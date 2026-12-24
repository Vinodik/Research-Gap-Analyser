from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database.session import get_db
from app.api.auth import get_current_user
from app.models.user import User
from app.models.paper import ResearchPaper, PaperAnalysis
from app.models.report import SearchHistory
from app.schemas import PaperResponse, PaperSearchRequest, PaperSearchResponse
from app.services.paper_search_service import paper_search_service
from app.services.research_service import research_service

router = APIRouter(prefix="/papers", tags=["Research Papers"])

@router.post("/search")
async def search_papers(
    search_in: PaperSearchRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Searches permitted publication metadata sources (arXiv, CrossRef, IEEE metadata) without bypassing paywalls."""
    results = await paper_search_service.search_papers(
        query=search_in.query,
        limit=search_in.limit or 10,
        year_start=search_in.year_start,
        year_end=search_in.year_end
    )

    # Save to SearchHistory for current user
    sh = SearchHistory(
        user_id=current_user.id,
        query=search_in.query,
        source="permitted_apis",
        results_count=str(len(results))
    )
    db.add(sh)
    db.commit()

    return {"query": search_in.query, "count": len(results), "papers": results}

@router.get("", response_model=List[PaperResponse])
def get_user_papers(
    project_id: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(ResearchPaper).filter(ResearchPaper.user_id == current_user.id)
    if project_id:
        query = query.filter(ResearchPaper.project_id == project_id)
    return query.order_by(ResearchPaper.created_at.desc()).all()

@router.get("/{paper_id}")
def get_paper_detail(
    paper_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    paper = db.query(ResearchPaper).filter(
        ResearchPaper.id == paper_id,
        ResearchPaper.user_id == current_user.id
    ).first()
    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")
    return paper

@router.post("/{paper_id}/analyze")
async def reanalyze_paper(
    paper_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    paper = db.query(ResearchPaper).filter(
        ResearchPaper.id == paper_id,
        ResearchPaper.user_id == current_user.id
    ).first()
    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")

    content = paper.abstract or paper.title
    if paper.uploaded_file and paper.uploaded_file.extracted_text:
        content = paper.uploaded_file.extracted_text

    analysis_dict = await research_service.analyze_paper_content(
        paper_title=paper.title,
        content_text=content,
        abstract=paper.abstract
    )

    # Update or create PaperAnalysis
    existing_analysis = db.query(PaperAnalysis).filter(PaperAnalysis.paper_id == paper.id).first()
    if not existing_analysis:
        existing_analysis = PaperAnalysis(paper_id=paper.id)
        db.add(existing_analysis)

    existing_analysis.problem_statement = analysis_dict.get("problem_statement")
    existing_analysis.objectives = analysis_dict.get("objectives")
    existing_analysis.methodology = analysis_dict.get("methodology")
    existing_analysis.algorithm_models = analysis_dict.get("algorithm_models")
    existing_analysis.dataset_info = analysis_dict.get("dataset_info")
    existing_analysis.results_summary = analysis_dict.get("results_summary")
    existing_analysis.limitations_json = str(analysis_dict.get("limitations", []))
    existing_analysis.future_work_json = str(analysis_dict.get("future_work", []))
    existing_analysis.strengths_json = str(analysis_dict.get("strengths", []))

    db.commit()
    return {"message": "Paper analysis updated successfully", "analysis": analysis_dict}
