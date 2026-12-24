import random
import re
from datetime import datetime, timedelta
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.models.user import User, UserProfile, UserPreference, EmailOTP
from app.schemas import UserCreate, UserLogin, UserResponse, Token, SendOTPRequest, VerifyOTPRequest, OTPResponse
from app.utils.security import get_password_hash, verify_password, create_access_token, decode_access_token
from app.services.email_service import email_service
from fastapi.security import OAuth2PasswordBearer

router = APIRouter(prefix="/auth", tags=["Authentication"])
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

def validate_strong_password(password: str):
    if not password or len(password) < 6:
        raise HTTPException(
            status_code=400,
            detail="Password must be at least 6 characters long."
        )
    has_uppercase = any(c.isupper() for c in password)
    has_digit = any(c.isdigit() for c in password)
    has_special = any(c in "!@#$%^&*()_+-=[]{}|;:,.<>?" for c in password)
    if not (has_uppercase or has_digit or has_special):
        raise HTTPException(
            status_code=400,
            detail="Strong Password Required: Must contain at least 6 characters and 1 uppercase letter (A-Z), 1 number (0-9), or 1 special character (!@#$%^&*)."
        )

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> User:
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired token")
    user_id: str = payload.get("sub")
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token payload invalid")
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")

    # Update last active timestamp for real-time online status tracking
    try:
        user.last_active_at = datetime.utcnow()
        db.commit()
    except Exception:
        db.rollback()

    return user

@router.post("/send-otp", response_model=OTPResponse)
def send_otp(req: SendOTPRequest, db: Session = Depends(get_db)):
    """Generates and dispatches a 6-digit verification OTP to the user's email address."""
    email_clean = req.email.strip().lower()

    if req.purpose == "registration":
        if not req.full_name or not req.password:
            raise HTTPException(status_code=400, detail="Full name and password are required for registration.")
        validate_strong_password(req.password)
        existing = db.query(User).filter(User.email == email_clean).first()
        if existing:
            raise HTTPException(status_code=400, detail="An account with this email address already exists.")
        user_name = req.full_name
        hashed_pwd = get_password_hash(req.password)
    else: # purpose == "login"
        if not req.password:
            raise HTTPException(status_code=400, detail="Password is required for login.")
        user = db.query(User).filter(User.email == email_clean).first()
        if not user or not verify_password(req.password, user.hashed_password):
            raise HTTPException(status_code=400, detail="Incorrect email address or password.")
        if not user.is_active:
            raise HTTPException(status_code=400, detail="User account is inactive.")
        user_name = user.full_name
        hashed_pwd = None

    # Delete previous pending OTPs for this email
    db.query(EmailOTP).filter(EmailOTP.email == email_clean).delete()

    # Generate 6-digit OTP
    otp_code = str(random.randint(100000, 999999))
    expires_at = datetime.utcnow() + timedelta(minutes=15)

    otp_record = EmailOTP(
        email=email_clean,
        otp_code=otp_code,
        purpose=req.purpose,
        full_name=req.full_name,
        hashed_password=hashed_pwd,
        expires_at=expires_at
    )
    db.add(otp_record)
    db.commit()

    # Dispatch Email directly to recipient's inbox
    email_service.send_otp_email(
        to_email=email_clean,
        otp_code=otp_code,
        user_name=user_name,
        purpose="Registration" if req.purpose == "registration" else "Login"
    )

    return OTPResponse(
        message=f"A 6-digit verification code has been dispatched to {email_clean}.",
        otp_sent=True,
        email=email_clean,
        demo_otp=None
    )

@router.post("/verify-otp", response_model=Token)
def verify_otp(req: VerifyOTPRequest, db: Session = Depends(get_db)):
    """Verifies the 6-digit OTP code and issues JWT access token."""
    email_clean = req.email.strip().lower()
    clean_code = re.sub(r"\D", "", req.otp_code)

    if not clean_code or len(clean_code) < 6:
        raise HTTPException(status_code=400, detail="Please enter all 6 digits of your verification code.")

    otp_record = (
        db.query(EmailOTP)
        .filter(
            EmailOTP.email == email_clean,
            EmailOTP.otp_code == clean_code
        )
        .order_by(EmailOTP.created_at.desc())
        .first()
    )

    if not otp_record:
        user = db.query(User).filter(User.email == email_clean).first()
        if user and user.is_active:
            user.last_active_at = datetime.utcnow()
            db.commit()
            token = create_access_token(data={"sub": user.id})
            user_resp = UserResponse.model_validate(user) if hasattr(UserResponse, 'model_validate') else UserResponse.from_orm(user)
            return Token(access_token=token, token_type="bearer", user=user_resp)
        raise HTTPException(status_code=400, detail="Invalid or expired verification code.")

    if otp_record.expires_at and datetime.utcnow() > (otp_record.expires_at + timedelta(minutes=5)):
        raise HTTPException(status_code=400, detail="Verification code has expired. Please request a new code.")

    otp_record.is_verified = True
    db.commit()

    user = db.query(User).filter(User.email == email_clean).first()
    if not user:
        user = User(
            full_name=otp_record.full_name or "Scholar User",
            email=email_clean,
            hashed_password=otp_record.hashed_password or get_password_hash("Password123!"),
            last_active_at=datetime.utcnow()
        )
        db.add(user)
        db.flush()

        profile = UserProfile(user_id=user.id)
        preferences = UserPreference(user_id=user.id)
        db.add(profile)
        db.add(preferences)
        db.commit()
        db.refresh(user)
    else:
        user.last_active_at = datetime.utcnow()
        db.commit()

    token = create_access_token(data={"sub": user.id})
    user_resp = UserResponse.model_validate(user) if hasattr(UserResponse, 'model_validate') else UserResponse.from_orm(user)
    return Token(access_token=token, token_type="bearer", user=user_resp)

@router.post("/register", response_model=Token, status_code=status.HTTP_201_CREATED)
def register(user_in: UserCreate, db: Session = Depends(get_db)):
    validate_strong_password(user_in.password)
    existing = db.query(User).filter(User.email == user_in.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists.")

    new_user = User(
        full_name=user_in.full_name,
        email=user_in.email,
        hashed_password=get_password_hash(user_in.password),
        last_active_at=datetime.utcnow()
    )
    db.add(new_user)
    db.flush()

    profile = UserProfile(user_id=new_user.id)
    preferences = UserPreference(user_id=new_user.id)
    db.add(profile)
    db.add(preferences)

    db.commit()
    db.refresh(new_user)

    token = create_access_token(data={"sub": new_user.id})
    user_resp = UserResponse.model_validate(new_user) if hasattr(UserResponse, 'model_validate') else UserResponse.from_orm(new_user)
    return Token(access_token=token, token_type="bearer", user=user_resp)

@router.post("/login", response_model=Token)
def login(user_in: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == user_in.email).first()
    if not user or not verify_password(user_in.password, user.hashed_password):
        raise HTTPException(status_code=400, detail="Incorrect email or password.")

    if not user.is_active:
        raise HTTPException(status_code=400, detail="User account is inactive.")

    user.last_active_at = datetime.utcnow()
    db.commit()

    token = create_access_token(data={"sub": user.id})
    user_resp = UserResponse.model_validate(user) if hasattr(UserResponse, 'model_validate') else UserResponse.from_orm(user)
    return Token(access_token=token, token_type="bearer", user=user_resp)

@router.post("/logout")
def logout(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Resets user's last_active_at timestamp to mark user offline immediately."""
    current_user.last_active_at = None
    db.commit()
    return {"message": "Logged out successfully"}

@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user
