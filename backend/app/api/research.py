from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List, Optional
from app.database.session import get_db
from app.api.auth import get_current_user
from app.models.user import User
from app.models.paper import ResearchPaper, PaperAnalysis
from app.models.research_gap import ResearchGap, GapCluster, Recommendation
from app.schemas import ComparisonRequest
from app.services.research_service import research_service
from app.services.clustering_service import clustering_service

router = APIRouter(prefix="/research", tags=["Research Gap Engine"])

@router.get("/dashboard-stats")
def get_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    total_papers = db.query(ResearchPaper).filter(ResearchPaper.user_id == current_user.id).count()
    total_gaps = db.query(ResearchGap).filter(ResearchGap.user_id == current_user.id).count()
    clusters_count = db.query(GapCluster).filter(GapCluster.user_id == current_user.id).count()

    # User-specific Severity distribution
    critical_gaps = db.query(ResearchGap).filter(ResearchGap.user_id == current_user.id, ResearchGap.severity == "Critical").count()
    high_gaps = db.query(ResearchGap).filter(ResearchGap.user_id == current_user.id, ResearchGap.severity == "High").count()
    medium_gaps = db.query(ResearchGap).filter(ResearchGap.user_id == current_user.id, ResearchGap.severity == "Medium").count()
    low_gaps = db.query(ResearchGap).filter(ResearchGap.user_id == current_user.id, ResearchGap.severity == "Low").count()

    # User-specific Gap types distribution
    gap_type_counts = (
        db.query(ResearchGap.gap_type, func.count(ResearchGap.id))
        .filter(ResearchGap.user_id == current_user.id)
        .group_by(ResearchGap.gap_type)
        .all()
    )

    gap_types_breakdown = [
        {"name": gt or "General", "count": cnt} for gt, cnt in gap_type_counts
    ]

    return {
        "total_papers_analyzed": total_papers,
        "total_gaps_identified": total_gaps,
        "clusters_count": clusters_count,
        "severity_distribution": [
            {"severity": "Critical", "count": critical_gaps, "color": "#2563eb"},
            {"severity": "High", "count": high_gaps, "color": "#38bdf8"},
            {"severity": "Medium", "count": medium_gaps, "color": "#60a5fa"},
            {"severity": "Low", "count": low_gaps, "color": "#818cf8"}
        ],
        "gap_types_breakdown": gap_types_breakdown
    }

@router.get("/gaps")
def get_all_gaps(
    project_id: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(ResearchGap).filter(ResearchGap.user_id == current_user.id)
    if project_id:
        query = query.filter(ResearchGap.project_id == project_id)
    return query.order_by(ResearchGap.created_at.desc()).all()

@router.get("/clusters")
def get_clusters(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(GapCluster).filter(GapCluster.user_id == current_user.id).all()

@router.post("/compare")
async def compare_papers_endpoint(
    req: ComparisonRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    papers = db.query(ResearchPaper).filter(
        ResearchPaper.id.in_(req.paper_ids),
        ResearchPaper.user_id == current_user.id
    ).all()
    if not papers:
        raise HTTPException(status_code=400, detail="No valid papers selected for comparison.")

    paper_dicts = []
    for p in papers:
        analysis_data = None
        if p.analysis:
            analysis_data = {
                "methodology": p.analysis.methodology,
                "limitations": p.analysis.limitations_json
            }
        paper_dicts.append({
            "title": p.title,
            "authors": p.authors or "Unknown",
            "publication_year": p.publication_year or 2024,
            "analysis": analysis_data
        })

    return await research_service.compare_papers(paper_dicts)

@router.post("/generate-v2")
async def generate_v2_ideas(
    domain: str = "Academic Research & Technology",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    clusters = get_clusters(db=db, current_user=current_user)
    clusters_dicts = [{"title": c.title, "domain": c.domain, "description": c.description} for c in clusters]
    return await research_service.generate_v2_recommendations(clusters_dicts, domain=domain)
