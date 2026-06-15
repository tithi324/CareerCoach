from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    goal = Column(String)
    current_level = Column(String)
    roadmaps = relationship("Roadmap", back_populates="owner")
    interviews = relationship("Interview", back_populates="owner")
    reviews = relationship("ProgressReview", back_populates="owner")

class Roadmap(Base):
    __tablename__ = "roadmaps"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String)
    status = Column(String, default="active")
    created_at = Column(String, default=datetime.datetime.utcnow().isoformat())
    owner = relationship("User", back_populates="roadmaps")
    milestones = relationship("Milestone", back_populates="roadmap")

class Milestone(Base):
    __tablename__ = "milestones"
    id = Column(Integer, primary_key=True, index=True)
    roadmap_id = Column(Integer, ForeignKey("roadmaps.id"))
    title = Column(String)
    description = Column(Text)
    resources = Column(JSON) # List of resources in JSON format
    order = Column(Integer)
    completed = Column(Boolean, default=False)
    roadmap = relationship("Roadmap", back_populates="milestones")

class Interview(Base):
    __tablename__ = "interviews"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    milestone_id = Column(Integer, ForeignKey("milestones.id"))
    transcript = Column(JSON)
    score = Column(Integer, nullable=True)
    feedback = Column(Text, nullable=True)
    owner = relationship("User", back_populates="interviews")

class ProgressReview(Base):
    __tablename__ = "progress_reviews"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    content = Column(Text)
    review_type = Column(String) # daily or weekly
    created_at = Column(String, default=datetime.datetime.utcnow().isoformat())
    owner = relationship("User", back_populates="reviews")
