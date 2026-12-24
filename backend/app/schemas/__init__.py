from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

# --- AUTH SCHEMAS ---
class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class SendOTPRequest(BaseModel):
    email: EmailStr
    purpose: str = "login"  # "login" or "registration"
    full_name: Optional[str] = None
    password: Optional[str] = None

class VerifyOTPRequest(BaseModel):
    email: EmailStr
    otp_code: str
    purpose: str = "login"

class OTPResponse(BaseModel):
    message: str
    otp_sent: bool
    email: str
    demo_otp: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    full_name: str
    email: str
    is_active: bool
    is_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class ProfileUpdate(BaseModel):
    institution: Optional[str] = None
    academic_role: Optional[str] = None
    primary_domain: Optional[str] = None
    bio: Optional[str] = None

class ProfileResponse(BaseModel):
    id: str
    user_id: str
    institution: Optional[str] = None
    academic_role: Optional[str] = None
    primary_domain: Optional[str] = None
    bio: Optional[str] = None
    avatar_url: Optional[str] = None

    class Config:
        from_attributes = True

class PreferenceUpdate(BaseModel):
    language: Optional[str] = "en"
    theme: Optional[str] = "dark"
    response_style: Optional[str] = "balanced"
    voice_enabled: Optional[bool] = True
    auto_read: Optional[bool] = False

class PreferenceResponse(BaseModel):
    language: str
    theme: str
    response_style: str
    voice_enabled: bool
    auto_read: bool

    class Config:
        from_attributes = True

# --- PROJECT SCHEMAS ---
class ProjectCreate(BaseModel):
    title: str
    domain: Optional[str] = None
    description: Optional[str] = None

class ProjectResponse(BaseModel):
    id: str
    title: str
    domain: Optional[str] = None
    description: Optional[str] = None
    status: str
    created_at: datetime

    class Config:
        from_attributes = True

# --- CHAT SCHEMAS ---
class MessageCreate(BaseModel):
    conversation_id: Optional[str] = None
    content: str
    language: Optional[str] = "en"
    attachments: Optional[List[str]] = []
    project_id: Optional[str] = None

class MessageResponse(BaseModel):
    id: str
    conversation_id: str
    role: str
    content: str
    language: str
    attachments_json: Optional[str] = None
    feedback: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class ConversationCreate(BaseModel):
    title: Optional[str] = "New Research Chat"
    language: Optional[str] = "en"
    project_id: Optional[str] = None

class ConversationResponse(BaseModel):
    id: str
    title: str
    language: str
    project_id: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    messages: Optional[List[MessageResponse]] = []

    class Config:
        from_attributes = True

# --- FILE SCHEMAS ---
class FileResponse(BaseModel):
    id: str
    filename: str
    original_filename: str
    file_type: str
    file_size_bytes: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True

# --- PAPER SCHEMAS ---
class PaperAnalysisData(BaseModel):
    problem_statement: Optional[str] = None
    objectives: Optional[str] = None
    methodology: Optional[str] = None
    algorithm_models: Optional[str] = None
    dataset_info: Optional[str] = None
    results_summary: Optional[str] = None
    limitations: Optional[List[str]] = []
    future_work: Optional[List[str]] = []
    strengths: Optional[List[str]] = []

class PaperResponse(BaseModel):
    id: str
    title: str
    authors: Optional[str] = None
    publication_year: Optional[int] = None
    publisher_or_journal: Optional[str] = None
    doi: Optional[str] = None
    url: Optional[str] = None
    domain: Optional[str] = None
    abstract: Optional[str] = None
    source_type: str
    analysis: Optional[PaperAnalysisData] = None
    created_at: datetime

    class Config:
        from_attributes = True

class PaperSearchRequest(BaseModel):
    query: str
    limit: Optional[int] = 10
    year_start: Optional[int] = None
    year_end: Optional[int] = None

class PaperSearchItem(BaseModel):
    title: str
    authors: Optional[str] = None
    publication_year: Optional[int] = None
    publisher_or_journal: Optional[str] = None
    doi: Optional[str] = None
    url: Optional[str] = None
    domain: Optional[str] = None
    abstract: Optional[str] = None
    source_type: str

class PaperSearchResponse(BaseModel):
    query: str
    count: int
    papers: List[PaperSearchItem]

# --- RESEARCH GAP & DASHBOARD SCHEMAS ---
class ResearchGapItem(BaseModel):
    id: str
    title: str
    gap_type: str
    description: str
    severity: str
    impact: Optional[str] = None
    paper_title: Optional[str] = None
    created_at: datetime

class GapClusterResponse(BaseModel):
    id: str
    title: str
    domain: Optional[str] = None
    description: Optional[str] = None
    frequency_count: int
    severity: str
    gaps: List[ResearchGapItem] = []

class RecommendationResponse(BaseModel):
    id: str
    cluster_title: Optional[str] = None
    title: str
    proposed_solution: str
    potential_technology: Optional[str] = None
    expected_improvement: Optional[str] = None
    novelty_aspect: Optional[str] = None

class ComparisonRequest(BaseModel):
    paper_ids: List[str]

class ReportCreate(BaseModel):
    project_id: Optional[str] = None
    report_title: str
    report_type: str
    paper_ids: Optional[List[str]] = []

class ReportResponse(BaseModel):
    id: str
    report_title: str
    report_type: str
    content_markdown: str
    pdf_file_path: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True
