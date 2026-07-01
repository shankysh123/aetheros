from sqlalchemy import Column, String, Integer, DateTime, ForeignKey, Text, JSON, Float
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), index=True)
    description = Column(Text, nullable=True)
    status = Column(String(50), default="initialized") # initialized, running, completed, failed
    created_at = Column(DateTime, default=datetime.utcnow)
    
    tasks = relationship("Task", back_populates="project", cascade="all, delete-orphan")
    files = relationship("GeneratedFile", back_populates="project", cascade="all, delete-orphan")

class Agent(Base):
    __tablename__ = "agents"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), unique=True, index=True)
    role = Column(String(100)) # Product Manager, System Architect, etc.
    avatar = Column(String(10))
    confidence_rating = Column(Float, default=95.0)

class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"))
    agent_role = Column(String(100))
    task_name = Column(String(255))
    output_file = Column(String(255), nullable=True)
    status = Column(String(50), default="idle") # idle, thinking, done
    progress = Column(Integer, default=0) # 0 to 100
    
    project = relationship("Project", back_populates="tasks")

class Log(Base):
    __tablename__ = "logs"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, index=True)
    agent_role = Column(String(100), nullable=True)
    message = Column(Text)
    level = Column(String(20), default="INFO") # INFO, SUCCESS, WARNING, ERROR
    timestamp = Column(DateTime, default=datetime.utcnow)

class GeneratedFile(Base):
    __tablename__ = "generated_files"

    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"))
    path = Column(String(500), index=True)
    content = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    project = relationship("Project", back_populates="files")

class MemoryItem(Base):
    __tablename__ = "memories"

    id = Column(Integer, primary_key=True, index=True)
    content = Column(Text)
    importance = Column(Integer, default=5) # 1 to 10 scale
    type = Column(String(50), default="semantic") # short-term, long-term, semantic, episodic, reflection
    decay_rate = Column(Float, default=0.05)
    created_at = Column(DateTime, default=datetime.utcnow)
    last_retrieved = Column(DateTime, default=datetime.utcnow)

class CalendarEvent(Base):
    __tablename__ = "calendar_events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255))
    start_time = Column(DateTime)
    end_time = Column(DateTime)
    description = Column(Text, nullable=True)
    is_conflict = Column(Float, default=0.0) # 0.0 means normal, 1.0 means active scheduling conflict
    attendees = Column(String(255), nullable=True)

class EmailItem(Base):
    __tablename__ = "emails"

    id = Column(Integer, primary_key=True, index=True)
    sender = Column(String(255))
    subject = Column(String(255))
    body = Column(Text)
    priority = Column(String(50), default="normal") # urgent, normal, low
    auto_reply_draft = Column(Text, nullable=True)
    is_processed = Column(Float, default=0.0) # 0.0 or 1.0 (float standard for graphing)
    received_at = Column(DateTime, default=datetime.utcnow)

class TwinConfig(Base):
    __tablename__ = "twin_config"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), default="AetherTwin")
    personality_profile = Column(Text, default="Highly analytical, precise, futuristic, proactive.")
    custom_instructions = Column(Text, default="Prioritize execution velocity and security validation.")
    emotional_state = Column(String(100), default="Calm / Focused")
    wake_word = Column(String(50), default="Aether")
    gemini_api_key = Column(String(255), default="")
    model_name = Column(String(100), default="gemini-3.5-flash")

