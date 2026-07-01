import os
import json
import asyncio
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, WebSocket, WebSocketDisconnect, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime

from .database import get_db, engine, Base
from . import models

# Ensure tables are created on database start
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AetherOS AI Twin Platform Backend",
    description="Enterprise REST and WebSocket service for coordinating autonomous AI Twin workspaces.",
    version="1.1.0"
)

# CORS Policy
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Schemas for inputs
class ProjectCreate(BaseModel):
    title: str
    description: Optional[str] = None

class ProjectOut(BaseModel):
    id: int
    title: str
    description: Optional[str]
    status: str
    created_at: datetime

    class Config:
        from_attributes = True

# Twin Config Schemas
class TwinConfigSchema(BaseModel):
    name: str
    personality_profile: str
    custom_instructions: str
    emotional_state: str
    wake_word: str
    gemini_api_key: Optional[str] = ""
    model_name: Optional[str] = "gemini-3.5-flash"

class MemoryCreateSchema(BaseModel):
    content: str
    importance: int
    type: str
    decay_rate: Optional[float] = 0.05

class CalendarEventSchema(BaseModel):
    title: str
    start_time: str
    end_time: str
    description: Optional[str] = None
    is_conflict: Optional[float] = 0.0
    attendees: Optional[str] = None

class TwinChatRequest(BaseModel):
    message: str

# WebSocket Manager for logs and node activities
class TelemetryManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def send_personal_message(self, message: str, websocket: WebSocket):
        try:
            await websocket.send_text(message)
        except Exception:
            pass

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
            except Exception:
                pass

manager = TelemetryManager()

@app.get("/")
def read_root():
    return {"status": "operational", "engine": "FastAPI", "workspace": "AetherOS"}

# Helper to get/create default config
def get_default_config(db: Session):
    config = db.query(models.TwinConfig).first()
    if not config:
        config = models.TwinConfig(
            name="AetherTwin",
            personality_profile="Highly analytical, precise, futuristic, proactive.",
            custom_instructions="Prioritize execution velocity and security validation.",
            emotional_state="Calm / Focused",
            wake_word="Aether",
            gemini_api_key="",
            model_name="gemini-3.5-flash"
        )
        db.add(config)
        db.commit()
        db.refresh(config)
    return config

# Project CRUD
@app.post("/api/projects", response_model=ProjectOut, status_code=status.HTTP_201_CREATED)
def create_project(project: ProjectCreate, db: Session = Depends(get_db)):
    db_project = models.Project(title=project.title, description=project.description)
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

@app.get("/api/projects", response_model=List[ProjectOut])
def get_projects(db: Session = Depends(get_db)):
    return db.query(models.Project).order_by(models.Project.created_at.desc()).all()

@app.get("/api/projects/{project_id}/files")
def get_project_files(project_id: int, db: Session = Depends(get_db)):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    files = db.query(models.GeneratedFile).filter(models.GeneratedFile.project_id == project_id).all()
    return [{"id": f.id, "path": f.path, "length": len(f.content)} for f in files]

@app.get("/api/projects/{project_id}/files/{file_id}")
def get_file_content(project_id: int, file_id: int, db: Session = Depends(get_db)):
    file = db.query(models.GeneratedFile).filter(
        models.GeneratedFile.project_id == project_id,
        models.GeneratedFile.id == file_id
    ).first()
    
    if not file:
        raise HTTPException(status_code=404, detail="File not found")
    return {"path": file.path, "content": file.content}

# Twin Config Endpoints
@app.get("/api/twin/config")
def get_twin_config(db: Session = Depends(get_db)):
    return get_default_config(db)

@app.post("/api/twin/config")
def update_twin_config(config_in: TwinConfigSchema, db: Session = Depends(get_db)):
    config = get_default_config(db)
    config.name = config_in.name
    config.personality_profile = config_in.personality_profile
    config.custom_instructions = config_in.custom_instructions
    config.emotional_state = config_in.emotional_state
    config.wake_word = config_in.wake_word
    config.gemini_api_key = config_in.gemini_api_key
    config.model_name = config_in.model_name
    db.commit()
    db.refresh(config)
    return config

# Memories Endpoints
@app.get("/api/twin/memories")
def get_memories(db: Session = Depends(get_db)):
    memories = db.query(models.MemoryItem).order_by(models.MemoryItem.created_at.desc()).all()
    if not memories:
        seeds = [
            models.MemoryItem(content="Cached user design standard: Neon accents, glassmorphic floating layouts, fluid animations.", importance=9, type="semantic"),
            models.MemoryItem(content="Workspace configured with SQLite database resilience fallback.", importance=8, type="working"),
            models.MemoryItem(content="Session log: Completed integration tests for RAG vector search mockups.", importance=6, type="episodic"),
            models.MemoryItem(content="Reflection: CPU loads stay below 20% with WebGL shader optimization.", importance=7, type="reflection")
        ]
        for seed in seeds:
            db.add(seed)
        db.commit()
        memories = db.query(models.MemoryItem).order_by(models.MemoryItem.created_at.desc()).all()
    return memories

@app.post("/api/twin/memories")
def create_memory(mem_in: MemoryCreateSchema, db: Session = Depends(get_db)):
    db_mem = models.MemoryItem(
        content=mem_in.content,
        importance=mem_in.importance,
        type=mem_in.type,
        decay_rate=mem_in.decay_rate
    )
    db.add(db_mem)
    db.commit()
    db.refresh(db_mem)
    return db_mem

@app.delete("/api/twin/memories/{memory_id}")
def delete_memory(memory_id: int, db: Session = Depends(get_db)):
    mem = db.query(models.MemoryItem).filter(models.MemoryItem.id == memory_id).first()
    if not mem:
        raise HTTPException(status_code=404, detail="Memory not found")
    db.delete(mem)
    db.commit()
    return {"status": "success"}

# Calendar Endpoints
@app.get("/api/twin/calendar")
def get_calendar(db: Session = Depends(get_db)):
    events = db.query(models.CalendarEvent).all()
    if not events:
        now = datetime.utcnow()
        seeds = [
            models.CalendarEvent(title="Standup: Multi-Agent Alignment", start_time=now, end_time=now, description="Reviewing PRD.md files with PM and Architect nodes.", is_conflict=0.0, attendees="PM Agent, Reasoner Agent"),
            models.CalendarEvent(title="Automated Code Audit Review", start_time=now, end_time=now, description="Security review of latest backend models.", is_conflict=1.0, attendees="Security Agent, DevOps Agent")
        ]
        for seed in seeds:
            db.add(seed)
        db.commit()
        events = db.query(models.CalendarEvent).all()
    return events

@app.post("/api/twin/calendar")
def create_calendar_event(event_in: CalendarEventSchema, db: Session = Depends(get_db)):
    try:
        start_dt = datetime.fromisoformat(event_in.start_time.replace("Z", "+00:00"))
        end_dt = datetime.fromisoformat(event_in.end_time.replace("Z", "+00:00"))
    except Exception:
        start_dt = datetime.utcnow()
        end_dt = datetime.utcnow()
        
    db_event = models.CalendarEvent(
        title=event_in.title,
        start_time=start_dt,
        end_time=end_dt,
        description=event_in.description,
        is_conflict=event_in.is_conflict or 0.0,
        attendees=event_in.attendees
    )
    db.add(db_event)
    db.commit()
    db.refresh(db_event)
    return db_event

# Emails Endpoints
@app.get("/api/twin/emails")
def get_emails(db: Session = Depends(get_db)):
    emails = db.query(models.EmailItem).all()
    if not emails:
        seeds = [
            models.EmailItem(sender="github-bot@github.com", subject="[Merge Request] Production Docker Deployment", body="All automated tests passed successfully. Requesting final DevOps authorization.", priority="urgent", auto_reply_draft="Auto-reply drafted: Proceeding to trigger CI/CD deploy.", is_processed=1.0),
            models.EmailItem(sender="client-relations@saas.com", subject="API Integration Delay Question", body="Can we schedule a call to resolve the WebSocket socket connection issues?", priority="normal", auto_reply_draft="Twin suggestion: Drafted response suggesting schedule openings.", is_processed=0.0)
        ]
        for seed in seeds:
            db.add(seed)
        db.commit()
        emails = db.query(models.EmailItem).all()
    return emails

@app.post("/api/twin/emails/{email_id}/reply")
def reply_email(email_id: int, db: Session = Depends(get_db)):
    email = db.query(models.EmailItem).filter(models.EmailItem.id == email_id).first()
    if not email:
        raise HTTPException(status_code=404, detail="Email not found")
    email.is_processed = 1.0
    db.commit()
    return {"status": "success", "replied_draft": email.auto_reply_draft}

# Twin Chat Endpoint
@app.post("/api/twin/chat")
def twin_chat(req: TwinChatRequest, db: Session = Depends(get_db)):
    msg = req.message.lower()
    config = get_default_config(db)
    
    if "help" in msg or "who" in msg:
        reply = f"I am {config.name}, your AI Digital Twin. I operate under settings: '{config.personality_profile}'. I monitor your emails, schedule, RAG knowledge graph, and code repos."
    elif "memory" in msg:
        count = db.query(models.MemoryItem).count()
        reply = f"Cognitive memory check: {count} active memory matrices. I have cached your layout settings and preference for dark themes."
    elif "schedule" in msg or "calendar" in msg or "meeting" in msg:
        reply = "Accessing calendar scheduler. I identified a conflict in 'Automated Code Audit Review' and drafted an alternate schedule proposal."
    elif "code" in msg or "file" in msg:
        reply = "Sandbox IDE ready. I can write FastAPI endpoints, create React components, or perform static security audits."
    else:
        reply = f"Understood. Accessing personality profile '{config.personality_profile}'. I will coordinate with the agent pipeline (PM, Architect, Backend, QA) to execute this task."
        
    return {"reply": reply, "twin_name": config.name, "emotional_state": config.emotional_state}

# WebSockets Endpoint - streams live telemetry and simulates multi-agent collaboration
@app.websocket("/api/ws/telemetry")
async def websocket_telemetry(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            raw_data = await websocket.receive_text()
            try:
                data = json.loads(raw_data)
                action = data.get("action")
                idea = data.get("idea", "Startup App")
                
                if action == "start_workflow":
                    # Simulate step-by-step multi-agent system execution and stream logs
                    steps = ["pm", "architect", "backend", "frontend", "qa", "security", "devops"]
                    log_templates = {
                        "pm": [
                            f"[PM] Scanning global market benchmarks for: '{idea}'...",
                            "[PM] Analyzing target demographics and key user personas.",
                            "[PM] Generating Product Requirements Document (PRD.md)."
                        ],
                        "architect": [
                            "[ARCHITECT] Inspecting PRD specifications...",
                            "[ARCHITECT] Structuring high-availability microservice node clusters.",
                            "[ARCHITECT] System Architecture layout written to architecture.md."
                        ],
                        "backend": [
                            "[BACKEND] Bootstrapping Python virtual environment...",
                            "[BACKEND] Creating SQLAlchemy models and CRUD endpoints.",
                            "[BACKEND] Code compiled successfully. Forwarding to Frontend."
                        ],
                        "frontend": [
                            "[FRONTEND] Configuring glassmorphic visual layout and UI variables.",
                            "[FRONTEND] Adding framer-motion page transition animations.",
                            "[FRONTEND] Compiling React bundle. Handoff to QA."
                        ],
                        "qa": [
                            "[QA] Bootstrapping pytest framework settings...",
                            "[QA] Simulating stress test: 1,500 concurrent connections.",
                            "[QA] Test suite passed successfully! 100% test completion."
                        ],
                        "security": [
                            "[SECURITY] Running static application security testing (SAST)...",
                            "[SECURITY] 0 critical vulnerabilities found. Audit completed."
                        ],
                        "devops": [
                            "[DEVOPS] Drafting multi-stage Docker build containers.",
                            "[DEVOPS] Deploying container clusters to environment: staging-v1.",
                            "[DEVOPS] Staging environment online! All nodes operational."
                        ]
                    }
                    
                    # Stream logs sequential
                    for step in steps:
                        # Broadcast start of agent state
                        await manager.broadcast(json.dumps({
                            "type": "agent_state",
                            "agent": step,
                            "status": "thinking",
                            "task": f"Node {step.upper()} executing active task thread..."
                        }))
                        await asyncio.sleep(0.8)
                        
                        # Stream individual logs
                        for log in log_templates[step]:
                            await manager.broadcast(json.dumps({
                                "type": "log",
                                "message": log,
                                "level": "INFO"
                            }))
                            await asyncio.sleep(0.5)
                        
                        # Broadcast complete agent state
                        await manager.broadcast(json.dumps({
                            "type": "agent_state",
                            "agent": step,
                            "status": "done",
                            "task": f"Successfully compiled results for {step}."
                        }))
                        await asyncio.sleep(0.5)
                        
                    # Final workflow complete
                    await manager.broadcast(json.dumps({
                        "type": "workflow_complete",
                        "status": "success",
                        "message": "All agent compile threads completed. Launching deployment target."
                    }))
                else:
                    # Echo broadcast
                    await manager.broadcast(json.dumps({
                        "type": "echo",
                        "message": f"Broadcast echo: {raw_data}"
                    }))
            except json.JSONDecodeError:
                await manager.broadcast(json.dumps({
                    "type": "error",
                    "message": f"Failed to parse JSON: {raw_data}"
                }))
    except WebSocketDisconnect:
        manager.disconnect(websocket)
