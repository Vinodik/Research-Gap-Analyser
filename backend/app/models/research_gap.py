from sqlalchemy import Column, String, Integer, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid
from app.database.session import Base

class GapCluster(Base):
    __tablename__ = "gap_clusters"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=True)
    title = Column(String, nullable=False)
    domain = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    frequency_count = Column(Integer, default=1)
    severity = Column(String, default="High")
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="gap_clusters")
    gaps = relationship("ResearchGap", back_populates="cluster")
    recommendations = relationship("Recommendation", back_populates="cluster", cascade="all, delete-orphan")

class ResearchGap(Base):
    __tablename__ = "research_gaps"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=True)
    paper_id = Column(String, ForeignKey("research_papers.id", ondelete="CASCADE"), nullable=True)
    project_id = Column(String, ForeignKey("research_projects.id", ondelete="CASCADE"), nullable=True)
    cluster_id = Column(String, ForeignKey("gap_clusters.id", ondelete="SET NULL"), nullable=True)
    title = Column(String, nullable=False)
    gap_type = Column(String, default="General")
    description = Column(Text, nullable=False)
    severity = Column(String, default="High")
    impact = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="gaps")
    paper = relationship("ResearchPaper", back_populates="gaps")
    project = relationship("ResearchProject", back_populates="gaps")
    cluster = relationship("GapCluster", back_populates="gaps")

class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    cluster_id = Column(String, ForeignKey("gap_clusters.id", ondelete="CASCADE"), nullable=True)
    title = Column(String, nullable=False)
    proposed_solution = Column(Text, nullable=False)
    potential_technology = Column(Text, nullable=True)
    expected_improvement = Column(Text, nullable=True)
    novelty_aspect = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    cluster = relationship("GapCluster", back_populates="recommendations")
