import os
from pydantic_settings import BaseSettings
from typing import List, Union, Optional
import json

class Settings(BaseSettings):
    PROJECT_NAME: str = "ResearchGap AI"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"

    PORT: int = 8000
    HOST: str = "0.0.0.0"
    ENV: str = "development"

    # SQLite Database URL
    DATABASE_URL: str = "sqlite:///./researchgap.db"

    # Auth
    JWT_SECRET_KEY: str = "super_secret_jwt_key_researchgap_ai_2025_change_in_production"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours

    # Free Email API / SMTP Settings
    RESEND_API_KEY: Optional[str] = os.getenv("RESEND_API_KEY", "")
    BREVO_API_KEY: Optional[str] = os.getenv("BREVO_API_KEY", "")
    SMTP_SERVER: str = os.getenv("SMTP_SERVER", "smtp.gmail.com")
    SMTP_PORT: int = int(os.getenv("SMTP_PORT", "587"))
    SMTP_USERNAME: Optional[str] = os.getenv("SMTP_USERNAME", "")
    SMTP_PASSWORD: Optional[str] = os.getenv("SMTP_PASSWORD", "")
    SENDER_EMAIL: Optional[str] = os.getenv("SENDER_EMAIL", "onboarding@resend.dev")

    # Gemini AI
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    GEMINI_MODEL: str = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")

    # Files
    UPLOAD_DIR: str = "uploads"
    GENERATED_REPORTS_DIR: str = "generated_reports"
    MAX_FILE_SIZE_MB: int = 25

    # CORS
    CORS_ORIGINS: Union[List[str], str] = ["http://localhost:5173", "http://127.0.0.1:5173"]

    def get_cors_origins(self) -> List[str]:
        if isinstance(self.CORS_ORIGINS, str):
            try:
                return json.loads(self.CORS_ORIGINS)
            except Exception:
                return [self.CORS_ORIGINS]
        return self.CORS_ORIGINS

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()
