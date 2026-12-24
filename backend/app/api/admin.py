from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Dict, Any
from app.database.session import get_db
from app.api.auth import get_current_user
from app.models.user import User, UserProfile
from app.models.paper import ResearchPaper, PaperAnalysis
from app.models.file import UploadedFile
from app.models.research_gap import ResearchGap, GapCluster
from app.models.conversation import Conversation, Message
from app.models.report import GeneratedReport, SearchHistory

router = APIRouter(prefix="/admin", tags=["Admin Portal Operations"])

def get_admin_user(current_user: User = Depends(get_current_user)) -> User:
    if not current_user.is_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access Denied: Admin privileges required."
        )
    return current_user

def format_last_active(last_active_at: datetime, online_cutoff: datetime) -> Dict[str, Any]:
    if not last_active_at:
        return {"is_online": False, "status_text": "Offline"}

    if last_active_at >= online_cutoff:
        return {"is_online": True, "status_text": "ONLINE NOW"}

    diff_seconds = (datetime.utcnow() - last_active_at).total_seconds()
    if diff_seconds < 3600:
        mins = max(1, int(diff_seconds / 60))
        return {"is_online": False, "status_text": f"Active {mins}m ago"}
    elif diff_seconds < 86400:
        hours = int(diff_seconds / 3600)
        return {"is_online": False, "status_text": f"Active {hours}h ago"}
    else:
        days = int(diff_seconds / 86400)
        return {"is_online": False, "status_text": f"Active {days}d ago"}

@router.get("/overview")
def get_admin_overview(
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    online_cutoff = datetime.utcnow() - timedelta(minutes=2)
    total_users = db.query(User).count()
    online_users = db.query(User).filter(User.last_active_at >= online_cutoff).count()
    total_papers = db.query(ResearchPaper).count()
    total_files = db.query(UploadedFile).count()
    total_gaps = db.query(ResearchGap).count()
    total_clusters = db.query(GapCluster).count()
    total_chats = db.query(Conversation).count()
    total_messages = db.query(Message).count()
    total_reports = db.query(GeneratedReport).count()

    return {
        "total_users": total_users,
        "online_users": online_users,
        "active_users": online_users,
        "total_papers": total_papers,
        "total_files": total_files,
        "total_gaps": total_gaps,
        "total_clusters": total_clusters,
        "total_chats": total_chats,
        "total_messages": total_messages,
        "total_reports": total_reports
    }

@router.get("/users")
def get_all_users_admin(
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    online_cutoff = datetime.utcnow() - timedelta(minutes=2)
    users = db.query(User).order_by(User.created_at.desc()).all()
    result = []
    for u in users:
        papers_cnt = db.query(ResearchPaper).filter(ResearchPaper.user_id == u.id).count()
        gaps_cnt = db.query(ResearchGap).filter(ResearchGap.user_id == u.id).count()
        chats_cnt = db.query(Conversation).filter(Conversation.user_id == u.id).count()
        reports_cnt = db.query(GeneratedReport).filter(GeneratedReport.user_id == u.id).count()

        active_info = format_last_active(u.last_active_at, online_cutoff)

        result.append({
            "id": u.id,
            "full_name": u.full_name,
            "email": u.email,
            "is_active": u.is_active,
            "is_admin": u.is_admin,
            "is_online": active_info["is_online"],
            "status_text": active_info["status_text"],
            "last_active_at": u.last_active_at,
            "created_at": u.created_at,
            "papers_count": papers_cnt,
            "gaps_count": gaps_cnt,
            "chats_count": chats_cnt,
            "reports_count": reports_cnt,
            "institution": u.profile.institution if u.profile else "N/A",
            "role": u.profile.academic_role if u.profile else "Scholar"
        })
    return result

@router.get("/chats")
def get_all_user_chats_admin(
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    conversations = db.query(Conversation).order_by(Conversation.updated_at.desc()).all()
    result = []
    for c in conversations:
        owner = db.query(User).filter(User.id == c.user_id).first()
        msgs = db.query(Message).filter(Message.conversation_id == c.id).order_by(Message.created_at.asc()).all()
        result.append({
            "id": c.id,
            "title": c.title,
            "user_email": owner.email if owner else "Unknown",
            "user_name": owner.full_name if owner else "Unknown",
            "created_at": c.created_at,
            "updated_at": c.updated_at,
            "messages_count": len(msgs),
            "messages": [
                {
                    "id": m.id,
                    "role": m.role,
                    "content": m.content,
                    "created_at": m.created_at
                } for m in msgs
            ]
        })
    return result

@router.get("/papers")
def get_all_user_papers_admin(
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    papers = db.query(ResearchPaper).order_by(ResearchPaper.created_at.desc()).all()
    result = []
    for p in papers:
        owner = db.query(User).filter(User.id == p.user_id).first()
        result.append({
            "id": p.id,
            "title": p.title,
            "user_email": owner.email if owner else "Unknown",
            "user_name": owner.full_name if owner else "Unknown",
            "source_type": p.source_type,
            "created_at": p.created_at,
            "has_analysis": p.analysis is not None
        })
    return result

@router.get("/database-view")
def get_database_view_admin(
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    users = db.query(User).all()
    papers = db.query(ResearchPaper).all()
    gaps = db.query(ResearchGap).all()
    chats = db.query(Conversation).all()
    reports = db.query(GeneratedReport).all()
    files = db.query(UploadedFile).all()

    return {
        "users": [{"id": u.id, "name": u.full_name, "email": u.email, "last_active": str(u.last_active_at)} for u in users],
        "papers": [{"id": p.id, "title": p.title, "user_id": p.user_id} for p in papers],
        "gaps": [{"id": g.id, "title": g.title, "severity": g.severity, "user_id": g.user_id} for g in gaps],
        "chats": [{"id": c.id, "title": c.title, "user_id": c.user_id} for c in chats],
        "reports": [{"id": r.id, "title": r.report_title, "user_id": r.user_id} for r in reports],
        "files": [{"id": f.id, "name": f.original_filename, "user_id": f.user_id} for f in files]
    }

@router.delete("/users/{user_id}")
def delete_user_admin(
    user_id: str,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user)
):
    if user_id == admin.id:
        raise HTTPException(status_code=400, detail="Cannot delete your own admin account.")

    target_user = db.query(User).filter(User.id == user_id).first()
    if not target_user:
        raise HTTPException(status_code=404, detail="User not found")

    db.delete(target_user)
    db.commit()
    return {"message": f"User {target_user.email} deleted successfully"}
