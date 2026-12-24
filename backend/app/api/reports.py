from fastapi import APIRouter, Depends, HTTPException, Query, Header
from fastapi.responses import FileResponse as FastAPIFileResponse
from sqlalchemy.orm import Session
from typing import List, Optional
import os
from app.database.session import get_db
from app.api.auth import get_current_user
from app.models.user import User
from app.models.report import GeneratedReport
from app.schemas import ReportCreate, ReportResponse
from app.services.gemini_service import gemini_service
from app.services.report_service import report_service
from app.utils.security import decode_access_token

router = APIRouter(prefix="/reports", tags=["Research Reports"])

def get_current_user_for_download(
    token: Optional[str] = Query(None),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
) -> User:
    jwt_token = token
    if not jwt_token and authorization and authorization.startswith("Bearer "):
        jwt_token = authorization.split(" ")[1]

    if not jwt_token:
        raise HTTPException(status_code=401, detail="Authentication token missing")

    payload = decode_access_token(jwt_token)
    if not payload or not payload.get("sub"):
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    user = db.query(User).filter(User.id == payload.get("sub")).first()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

@router.get("", response_model=List[ReportResponse])
def get_user_reports(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(GeneratedReport).filter(GeneratedReport.user_id == current_user.id).order_by(GeneratedReport.created_at.desc()).all()

@router.post("/generate", response_model=ReportResponse)
async def generate_report(
    req: ReportCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Prompt Gemini to author a comprehensive markdown academic report
    prompt = f"""
Write a rigorous, publication-grade academic report on the topic: "{req.report_title}".
Report Type: {req.report_type.replace('_', ' ').title()}

Please format using full Markdown headings and bullet points:
# Executive Summary
## 1. Research Domain & Problem Context
## 2. Synthesis of Existing Literature
## 3. Comprehensive Identification of Research Gaps
## 4. Gap Severity & Opportunity Ranking
## 5. Proposed "Version 2" Architecture & Solution Strategy
## 6. Expected Performance & Novelty
## 7. Future Scope & Conclusion
"""
    markdown_content = await gemini_service.generate_text(prompt, system_instruction="You are a Distinguished AI Research Fellow writing formal academic literature review reports.")

    # Create report record
    report = GeneratedReport(
        user_id=current_user.id,
        project_id=req.project_id,
        report_title=req.report_title,
        report_type=req.report_type,
        content_markdown=markdown_content
    )
    db.add(report)
    db.flush()

    # Generate PDF
    pdf_path = report_service.generate_pdf_report(
        report_id=report.id,
        title=req.report_title,
        report_type=req.report_type,
        markdown_content=markdown_content,
        user_name=current_user.full_name
    )
    report.pdf_file_path = pdf_path

    db.commit()
    db.refresh(report)
    return report

@router.get("/{report_id}/download-pdf")
def download_pdf_report(
    report_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user_for_download)
):
    report = db.query(GeneratedReport).filter(GeneratedReport.id == report_id, GeneratedReport.user_id == current_user.id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report record not found")

    # On-demand PDF generation if file is missing
    if not report.pdf_file_path or not os.path.exists(report.pdf_file_path):
        pdf_path = report_service.generate_pdf_report(
            report_id=report.id,
            title=report.report_title,
            report_type=report.report_type,
            markdown_content=report.content_markdown,
            user_name=current_user.full_name
        )
        report.pdf_file_path = pdf_path
        db.commit()

    if not report.pdf_file_path or not os.path.exists(report.pdf_file_path):
        raise HTTPException(status_code=500, detail="Failed to build PDF file for report")

    safe_filename = "".join([c if c.isalnum() or c in ("-", "_") else "_" for c in report.report_title]) + ".pdf"

    return FastAPIFileResponse(
        path=report.pdf_file_path,
        filename=safe_filename,
        media_type="application/pdf"
    )
