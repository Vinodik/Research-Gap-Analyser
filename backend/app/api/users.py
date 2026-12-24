from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.session import get_db
from app.api.auth import get_current_user
from app.models.user import User, UserProfile, UserPreference
from app.schemas import ProfileUpdate, ProfileResponse, PreferenceUpdate, PreferenceResponse

router = APIRouter(prefix="/users", tags=["User Profile & Settings"])

@router.get("/profile", response_model=ProfileResponse)
def get_profile(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    profile = db.query(UserProfile).filter(UserProfile.user_id == current_user.id).first()
    if not profile:
        profile = UserProfile(user_id=current_user.id)
        db.add(profile)
        db.commit()
        db.refresh(profile)
    return profile

@router.put("/profile", response_model=ProfileResponse)
def update_profile(
    up_in: ProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    profile = db.query(UserProfile).filter(UserProfile.user_id == current_user.id).first()
    if not profile:
        profile = UserProfile(user_id=current_user.id)
        db.add(profile)

    if up_in.institution is not None:
        profile.institution = up_in.institution
    if up_in.academic_role is not None:
        profile.academic_role = up_in.academic_role
    if up_in.primary_domain is not None:
        profile.primary_domain = up_in.primary_domain
    if up_in.bio is not None:
        profile.bio = up_in.bio

    db.commit()
    db.refresh(profile)
    return profile

@router.get("/preferences", response_model=PreferenceResponse)
def get_preferences(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    pref = db.query(UserPreference).filter(UserPreference.user_id == current_user.id).first()
    if not pref:
        pref = UserPreference(user_id=current_user.id)
        db.add(pref)
        db.commit()
        db.refresh(pref)
    return pref

@router.put("/preferences", response_model=PreferenceResponse)
def update_preferences(
    pref_in: PreferenceUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    pref = db.query(UserPreference).filter(UserPreference.user_id == current_user.id).first()
    if not pref:
        pref = UserPreference(user_id=current_user.id)
        db.add(pref)

    if pref_in.language is not None:
        pref.language = pref_in.language
    if pref_in.theme is not None:
        pref.theme = pref_in.theme
    if pref_in.response_style is not None:
        pref.response_style = pref_in.response_style
    if pref_in.voice_enabled is not None:
        pref.voice_enabled = pref_in.voice_enabled
    if pref_in.auto_read is not None:
        pref.auto_read = pref_in.auto_read

    db.commit()
    db.refresh(pref)
    return pref
