from sqlalchemy import Column, String, Integer, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.database.session import Base

class ResearchPaper(Base):
    __tablename__ = "research_papers"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=True)
    project_id = Column(String, ForeignKey("research_projects.id", ondelete="SET NULL"), nullable=True)
    uploaded_file_id = Column(String, ForeignKey("uploaded_files.id", ondelete="SET NULL"), nullable=True)
    title = Column(String, nullable=False)
    authors = Column(String, nullable=True)
    publication_year = Column(Integer, nullable=True)
    publisher_or_journal = Column(String, nullable=True)
    doi = Column(String, nullable=True)
    url = Column(String, nullable=True)
    domain = Column(String, nullable=True)
    abstract = Column(Text, nullable=True)
    source_type = Column(String, default="uploaded")
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="papers")
    project = relationship("ResearchProject", back_populates="papers")
    uploaded_file = relationship("UploadedFile", back_populates="paper")
    analysis = relationship("PaperAnalysis", back_populates="paper", uselist=False, cascade="all, delete-orphan")
    gaps = relationship("ResearchGap", back_populates="paper", cascade="all, delete-orphan")

class PaperAnalysis(Base):
    __tablename__ = "paper_analysis"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    paper_id = Column(String, ForeignKey("research_papers.id", ondelete="CASCADE"), unique=True, nullable=False)
    problem_statement = Column(Text, nullable=True)
    objectives = Column(Text, nullable=True)
    methodology = Column(Text, nullable=True)
    algorithm_models = Column(Text, nullable=True)
    dataset_info = Column(Text, nullable=True)
    results_summary = Column(Text, nullable=True)
    limitations_json = Column(Text, nullable=True)
    future_work_json = Column(Text, nullable=True)
    strengths_json = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    paper = relationship("ResearchPaper", back_populates="analysis")
