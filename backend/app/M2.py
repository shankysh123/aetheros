import os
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
    title="NEXUS AI SOFTWARE COMPANY Backend",
    description="Enterprise REST and WebSocket service for coordinating autonomous AI workflows.",
    version="1.0.0"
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
        orm_mode = True

# WebSocket Manager for logs and node activities
class TelemetryManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def send_personal_message(self, message: str, websocket: WebSocket):
        await websocket.send_text(message)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)

manager = TelemetryManager()

@app.get("/")
def read_root():
    return {"status": "operational", "engine": "FastAPI", "workspace": "NEXUS AI"}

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

# WebSockets endpoint
@app.websocket("/api/ws/telemetry")
async def websocket_telemetry(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Keep-alive loop
            data = await websocket.receive_text()
            await manager.broadcast(f"[WS_BROADCAST] {data}")
    except WebSocketDisconnect:
      manager.disconnect(websocket)
