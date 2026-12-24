import os
from app.database.session import engine, Base, SessionLocal
import app.models  # Ensure all models are registered
from app.models.user import User, UserProfile, UserPreference
from app.utils.security import get_password_hash

DEMO_EMAIL = "manjunath@gmail.com"
DEMO_PASS = "manjunath@123"
DEMO_NAME = "Dr. Manjunath"

ADMIN_EMAIL = "admin@gmail.com"
ADMIN_PASS = "Admin123"
ADMIN_NAME = "System Administrator"

def init_db():
    print("Initializing Database tables...")
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully!")

    db = SessionLocal()
    try:
        # 1. Seed / Verify Demo Account
        demo_user = db.query(User).filter(User.email == DEMO_EMAIL).first()
        if not demo_user:
            print(f"Seeding Demo Account: {DEMO_EMAIL}...")
            demo_user = User(
                full_name=DEMO_NAME,
                email=DEMO_EMAIL,
                hashed_password=get_password_hash(DEMO_PASS),
                is_active=True,
                is_admin=False
            )
            db.add(demo_user)
            db.flush()

            profile = UserProfile(
                user_id=demo_user.id,
                institution="Indian Institute of Science (IISc)",
                academic_role="Professor",
                primary_domain="Artificial Intelligence & Computer Vision",
                bio="Senior AI Researcher studying deepfake detection, out-of-distribution robustness, and multi-modal forensics."
            )
            preferences = UserPreference(
                user_id=demo_user.id,
                language="en",
                theme="dark",
                response_style="academic"
            )
            db.add(profile)
            db.add(preferences)
            db.commit()
            print("Demo Account seeded successfully!")
        else:
            demo_user.hashed_password = get_password_hash(DEMO_PASS)
            db.commit()

        # 2. Seed / Verify Admin Account
        admin_user = db.query(User).filter(User.email == ADMIN_EMAIL).first()
        if not admin_user:
            print(f"Seeding Admin Account: {ADMIN_EMAIL}...")
            admin_user = User(
                full_name=ADMIN_NAME,
                email=ADMIN_EMAIL,
                hashed_password=get_password_hash(ADMIN_PASS),
                is_active=True,
                is_admin=True
            )
            db.add(admin_user)
            db.flush()

            profile = UserProfile(
                user_id=admin_user.id,
                institution="ResearchGap AI Operations",
                academic_role="System Administrator",
                primary_domain="Platform Operations & Analytics",
                bio="Super Admin for ResearchGap AI Platform, Users & Database Vault."
            )
            preferences = UserPreference(
                user_id=admin_user.id,
                language="en",
                theme="dark",
                response_style="academic"
            )
            db.add(profile)
            db.add(preferences)
            db.commit()
            print("Admin Account seeded successfully!")
        else:
            admin_user.hashed_password = get_password_hash(ADMIN_PASS)
            admin_user.is_admin = True
            db.commit()
            print(f"Admin Account verified: {ADMIN_EMAIL}")

    except Exception as e:
        print(f"Error seeding database accounts: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    init_db()
