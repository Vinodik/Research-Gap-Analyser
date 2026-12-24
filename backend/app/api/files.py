import os
import uuid
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database.session import get_db
from app.api.auth import get_current_user
from app.models.user import User
from app.models.file import UploadedFile, FileChunk
from app.models.paper import ResearchPaper, PaperAnalysis
from app.models.research_gap import ResearchGap
from app.schemas import FileResponse, PaperResponse
from app.services.document_service import document_service
from app.services.research_service import research_service
from app.config import settings

router = APIRouter(prefix="/files", tags=["File Storage & Upload"])

ALLOWED_EXTENSIONS = {"pdf", "docx", "doc", "txt", "png", "jpg", "jpeg", "webp"}

@router.post("/upload", response_model=FileResponse)
async def upload_file(
    file: UploadFile = File(...),
    project_id: Optional[str] = Form(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Validate extension
    filename = file.filename or "file"
    ext = filename.split(".")[-1].lower() if "." in filename else ""
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type .{ext}. Allowed types: {', '.join(ALLOWED_EXTENSIONS)}"
        )

    # Validate file size
    contents = await file.read()
    size_mb = len(contents) / (1024 * 1024)
    if size_mb > settings.MAX_FILE_SIZE_MB:
        raise HTTPException(
            status_code=400,
            detail=f"File size exceeds maximum permitted limit of {settings.MAX_FILE_SIZE_MB}MB."
        )

    # Save file locally
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    unique_filename = f"{uuid.uuid4().hex}_{filename}"
    file_path = os.path.join(settings.UPLOAD_DIR, unique_filename)

    with open(file_path, "wb") as f:
        f.write(contents)

    # Extract text content
    extracted_text = ""
    status_str = "processed"
    error_msg = None
    try:
        extracted_text = document_service.extract_text(file_path, ext)
    except Exception as e:
        status_str = "error"
        error_msg = str(e)

    # Save UploadedFile record in DB with user_id
    db_file = UploadedFile(
        user_id=current_user.id,
        filename=unique_filename,
        original_filename=filename,
        file_path=file_path,
        file_type=ext,
        file_size_bytes=len(contents),
        extracted_text=extracted_text,
        status=status_str,
        error_message=error_msg
    )
    db.add(db_file)
    db.flush()

    # Create chunks if text extracted
    if extracted_text:
        chunks = document_service.chunk_text(extracted_text)
        for chunk in chunks:
            db_chunk = FileChunk(
                uploaded_file_id=db_file.id,
                chunk_index=chunk["index"],
                content=chunk["content"],
                token_count=chunk["token_count"]
            )
            db.add(db_chunk)

    # Auto-register ResearchPaper if it's a PDF / DOCX research document
    if ext in ["pdf", "docx", "doc", "txt"] and extracted_text:
        paper_title = filename.rsplit(".", 1)[0].replace("_", " ").title()
        paper = ResearchPaper(
            user_id=current_user.id,
            project_id=project_id,
            uploaded_file_id=db_file.id,
            title=paper_title,
            abstract=extracted_text[:1000],
            source_type="uploaded"
        )
        db.add(paper)
        db.flush()

        # Perform background automated Gemini analysis & save ResearchGap records for this user
        try:
            analysis_dict = await research_service.analyze_paper_content(
                paper_title=paper_title,
                content_text=extracted_text,
                abstract=extracted_text[:1000]
            )
            paper_analysis = PaperAnalysis(
                paper_id=paper.id,
                problem_statement=analysis_dict.get("problem_statement"),
                objectives=analysis_dict.get("objectives"),
                methodology=analysis_dict.get("methodology"),
                algorithm_models=analysis_dict.get("algorithm_models"),
                dataset_info=analysis_dict.get("dataset_info"),
                results_summary=analysis_dict.get("results_summary"),
                limitations_json=str(analysis_dict.get("limitations", [])),
                future_work_json=str(analysis_dict.get("future_work", [])),
                strengths_json=str(analysis_dict.get("strengths", []))
            )
            db.add(paper_analysis)

            # Auto-save extracted research gaps tied to this user
            extracted_gaps = analysis_dict.get("research_gaps", [])
            for gap_item in extracted_gaps:
                rg = ResearchGap(
                    user_id=current_user.id,
                    paper_id=paper.id,
                    project_id=project_id,
                    title=gap_item.get("title", "Methodological Limitation"),
                    gap_type=gap_item.get("gap_type", "General"),
                    description=gap_item.get("description", "Identified research gap"),
                    severity=gap_item.get("severity", "High"),
                    impact=gap_item.get("impact", "")
                )
                db.add(rg)

        except Exception as e:
            pass

    db.commit()
    db.refresh(db_file)
    return db_file

@router.get("", response_model=List[FileResponse])
def get_user_files(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(UploadedFile).filter(UploadedFile.user_id == current_user.id).order_by(UploadedFile.created_at.desc()).all()

@router.delete("/{file_id}")
def delete_file(
    file_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_file = db.query(UploadedFile).filter(UploadedFile.id == file_id, UploadedFile.user_id == current_user.id).first()
    if not db_file:
        raise HTTPException(status_code=404, detail="File not found")

    # Remove physically from disk
    if os.path.exists(db_file.file_path):
        try:
            os.remove(db_file.file_path)
        except Exception:
            pass

    db.delete(db_file)
    db.commit()
    return {"message": "File removed successfully"}
