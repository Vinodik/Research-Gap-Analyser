import json
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database.session import get_db
from app.api.auth import get_current_user
from app.models.user import User
from app.models.conversation import Conversation, Message
from app.models.file import UploadedFile
from app.schemas import MessageCreate, MessageResponse, ConversationCreate, ConversationResponse
from app.services.gemini_service import gemini_service
from app.services.translation_service import translation_service

router = APIRouter(prefix="/chat", tags=["AI Chat"])

@router.get("/conversations", response_model=List[ConversationResponse])
def get_conversations(
    project_id: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Conversation).filter(Conversation.user_id == current_user.id)
    if project_id:
        query = query.filter(Conversation.project_id == project_id)
    return query.order_by(Conversation.updated_at.desc()).all()

@router.post("/conversations", response_model=ConversationResponse)
def create_conversation(
    conv_in: ConversationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    conv = Conversation(
        user_id=current_user.id,
        project_id=conv_in.project_id,
        title=conv_in.title or "New Research Chat",
        language=conv_in.language or "en"
    )
    db.add(conv)
    db.commit()
    db.refresh(conv)
    return conv

@router.get("/conversations/{conv_id}", response_model=ConversationResponse)
def get_conversation_detail(
    conv_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    conv = db.query(Conversation).filter(Conversation.id == conv_id, Conversation.user_id == current_user.id).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found")
    return conv

@router.delete("/conversations/{conv_id}")
def delete_conversation(
    conv_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    conv = db.query(Conversation).filter(Conversation.id == conv_id, Conversation.user_id == current_user.id).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found")
    db.delete(conv)
    db.commit()
    return {"message": "Conversation deleted successfully"}

@router.post("/send")
async def send_message_stream(
    msg_in: MessageCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Sends a message and streams back the AI response using Server-Sent Events (SSE)."""
    # 1. Fetch or create conversation
    conv_id = msg_in.conversation_id
    if not conv_id:
        # Title generated from first 30 chars of user query
        auto_title = msg_in.content[:35] + "..." if len(msg_in.content) > 35 else msg_in.content
        conv = Conversation(
            user_id=current_user.id,
            project_id=msg_in.project_id,
            title=auto_title,
            language=msg_in.language or "en"
        )
        db.add(conv)
        db.flush()
        conv_id = conv.id
    else:
        conv = db.query(Conversation).filter(Conversation.id == conv_id, Conversation.user_id == current_user.id).first()
        if not conv:
            raise HTTPException(status_code=404, detail="Conversation not found")

    # 2. Add user message
    user_msg = Message(
        conversation_id=conv_id,
        role="user",
        content=msg_in.content,
        language=msg_in.language or "en",
        attachments_json=json.dumps(msg_in.attachments) if msg_in.attachments else None
    )
    db.add(user_msg)
    db.commit()

    # 3. Context gathering from uploaded files / attachments
    file_context = ""
    if msg_in.attachments:
        files = db.query(UploadedFile).filter(UploadedFile.id.in_(msg_in.attachments)).all()
        for f in files:
            if f.extracted_text:
                file_context += f"\n--- ATTACHED FILE CONTENT: {f.original_filename} ---\n{f.extracted_text[:4000]}\n"

    # 4. Assemble history for Gemini
    history_messages = []
    prev_messages = db.query(Message).filter(Message.conversation_id == conv_id).order_by(Message.created_at.asc()).all()
    for m in prev_messages[-10:]:  # Keep last 10 messages for context efficiency
        history_messages.append({"role": m.role, "content": m.content})

    if file_context:
        history_messages[-1]["content"] = f"{file_context}\n\nUSER QUESTION: {msg_in.content}"

    # 5. Language System Prompt
    lang_instruction = translation_service.get_system_language_instruction(msg_in.language or "en")
    system_prompt = f"You are ResearchGap AI, an elite academic research assistant. Ground your answers strictly on paper facts and clear scientific reasoning. Never invent non-existent papers or citations. {lang_instruction}"

    async def sse_generator():
        # Yield metadata event
        yield f"data: {json.dumps({'type': 'metadata', 'conversation_id': conv_id})}\n\n"

        full_assistant_text = ""
        async for chunk in gemini_service.generate_response_stream(history_messages, system_instruction=system_prompt):
            full_assistant_text += chunk
            yield f"data: {json.dumps({'type': 'chunk', 'text': chunk})}\n\n"

        # Save assistant message to database after stream finishes
        db_assistant = Message(
            conversation_id=conv_id,
            role="assistant",
            content=full_assistant_text,
            language=msg_in.language or "en"
        )
        db.add(db_assistant)
        db.commit()

        yield f"data: {json.dumps({'type': 'done', 'message_id': db_assistant.id})}\n\n"

    return StreamingResponse(sse_generator(), media_type="text/event-stream")
