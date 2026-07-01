// Simulation Data Generator for NEXUS AI SOFTWARE COMPANY

export function getSimulationData(idea) {
  const cleanIdea = idea || "Enterprise AI Platform";
  const nameSlug = cleanIdea.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const pascalName = cleanIdea.replace(/(^\w|\s\w)/g, m => m.toUpperCase().trim());

  return {
    pm: {
      role: "Product Manager",
      avatar: "🧠",
      confidence: 96,
      fileName: "PRD.md",
      task: "Gathering requirements, conducting competitor analysis, and generating Product Requirements Document (PRD).",
      logs: [
        `[PM] Scanning global market benchmarks for idea: "${cleanIdea}"...`,
        `[PM] Analyzing target demographics and key user personas.`,
        `[PM] Formulating core functional specifications.`,
        `[PM] Mapping Epics: Authentication, Analytics Dashboard, Realtime processing, Database integrations.`,
        `[PM] Writing Product Requirements Document (PRD)...`,
        `[PM] PRD.md created successfully. Passing specifications to System Architect.`
      ],
      code: `# Product Requirements Document (PRD) - ${pascalName}

## 1. Executive Summary
Autonomous software system generated for: "${cleanIdea}". 
Our objective is to deliver a production-ready, highly-scalable, and secure enterprise solution matching these criteria.

## 2. Target Audience & Personas
- **Primary User**: Professional operators demanding instant workflows, responsive analytics, and automation.
- **System Administrator**: Demands detailed metrics, JWT-based security access, audit logs, and environment reliability.

## 3. Core Feature Requirements
1. **User Authentication**: Secure JWT/OAuth2 login with role-based access control (RBAC).
2. **Dashboard UI**: Immersive, glassmorphic layout displaying live telemetry and interactive states.
3. **Core Processing Engine**: High-throughput microservice handling data parsing, analytics, and cache storage.
4. **Relational Database**: Postgres schema representing user profiles, transactions, and event logs.
5. **Realtime Notifications**: Persistent WebSockets for streaming events directly to frontend.

## 4. Key Performance Indicators (KPIs)
- **Latencies**: 99th percentile response time < 200ms.
- **Availability**: 99.99% uptime target under microservice orchestration.
- **Coverage**: System test coverage minimum of 90%.`
    },
    architect: {
      role: "System Architect",
      avatar: "📐",
      confidence: 98,
      fileName: "architecture.md",
      task: "Designing microservices schema, drawing entity-relationship diagrams, and structuring routing layout.",
      logs: [
        `[ARCHITECT] Inspecting PRD specifications for ${pascalName}...`,
        `[ARCHITECT] Structuring high-availability microservice node clusters.`,
        `[ARCHITECT] Selecting technologies: FastAPI (Python), PostgreSQL, Redis caching, RabbitMQ queue.`,
        `[ARCHITECT] Designing relational schema database models.`,
        `[ARCHITECT] Defining API routes and payload validation schemas.`,
        `[ARCHITECT] System Architecture layout written to architecture.md. Handoff to Backend Engineer.`
      ],
      code: `# System Architecture & Database Design - ${pascalName}

## 1. Microservices Topology

\`\`\`mermaid
graph TD
    Client[Client Browser / Mobile] -->|HTTPS / WSS| Nginx[NGINX Gateway]
    Nginx -->|Route Request| FastAPI[FastAPI App Instance]
    FastAPI -->|Write/Read| Postgres[(PostgreSQL DB)]
    FastAPI -->|Cache / Sub| Redis[(Redis Cache & PubSub)]
    FastAPI -->|Enqueue Work| Celery[Celery Task Workers]
    Celery -->|Queue Broker| RabbitMQ{RabbitMQ Broker}
\`\`\`

## 2. Relational Database Schema (Postgres)

### Table: users
- \`id\`: UUID (Primary Key)
- \`email\`: VARCHAR(255) (Unique, Index)
- \`hashed_password\`: VARCHAR(255)
- \`role\`: VARCHAR(50) (Default: 'viewer')
- \`created_at\`: TIMESTAMP

### Table: projects
- \`id\`: UUID (Primary Key)
- \`owner_id\`: UUID (Foreign Key -> users.id)
- \`title\`: VARCHAR(255)
- \`specification\`: TEXT
- \`status\`: VARCHAR(50)
- \`created_at\`: TIMESTAMP

### Table: activities
- \`id\`: BIGSERIAL (Primary Key)
- \`project_id\`: UUID (Foreign Key -> projects.id)
- \`action_name\`: VARCHAR(100)
- \`payload\`: JSONB
- \`timestamp\`: TIMESTAMP

## 3. Caching Strategy
- **Redis Hash Keys**: \`user:session:<session_id>\` (Expires: 24h)
- **Cache-Aside Pattern**: Cache database records for projects under \`project:cache:<project_id>\` (TTL: 10m)`
    },
    backend: {
      role: "Backend Engineer",
      avatar: "⚙️",
      confidence: 95,
      fileName: "backend_api.py",
      task: "Developing FastAPI server endpoints, database connections, and model controllers.",
      logs: [
        `[BACKEND] Bootstrapping Python virtual environment...`,
        `[BACKEND] Creating SQLAlchemy models for users, projects, and logs.`,
        `[BACKEND] Integrating Redis caching middlewares.`,
        `[BACKEND] Implementing CRUD routers for project resources.`,
        `[BACKEND] Designing real-time WebSocket connection manager.`,
        `[BACKEND] Code compiled successfully with 0 errors. Forwarding to Frontend Engineer.`
      ],
      code: `\"\"\"
FastAPI Backend Application - ${pascalName}
\"\"\"
import os
from datetime import datetime, timedelta
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, status, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
import sqlalchemy as sa
from sqlalchemy.orm import Session
import redis

app = FastAPI(
    title="${pascalName} Backend API",
    description="Enterprise API engine orchestrating simulated project data.",
    version="1.0.0"
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect to Redis
redis_client = redis.Redis(host=os.getenv("REDIS_HOST", "localhost"), port=6379, db=0)

# Models / Schema
class ProjectCreate(BaseModel):
    title: str
    description: str

class ProjectOut(BaseModel):
    id: int
    title: str
    description: str
    status: str
    created_at: datetime

    class Config:
        orm_mode = True

# WebSocket Manager for Realtime telemetry
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            await connection.send_text(message)

manager = ConnectionManager()

@app.get("/")
def read_root():
    return {"status": "online", "platform": "${pascalName}"}

@app.post("/api/projects", response_model=ProjectOut, status_code=status.HTTP_201_CREATED)
def create_project(project: ProjectCreate):
    # Simulated database insert & cache invalidation
    new_project = {
        "id": 101,
        "title": project.title,
        "description": project.description,
        "status": "initialized",
        "created_at": datetime.utcnow()
      }
    redis_client.set(f"project:cache:101", str(new_project), ex=600)
    return new_project

@app.websocket("/api/ws/telemetry")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            await manager.broadcast(f"Telemetry pulse received: {data}")
    except WebSocketDisconnect:
        manager.disconnect(websocket)
`
    },
    frontend: {
      role: "Frontend Engineer",
      avatar: "🎨",
      confidence: 97,
      fileName: "App.jsx",
      task: "Crafting UI layout, glassmorphic card grids, navigation routing, and Framer Motion transitions.",
      logs: [
        `[FRONTEND] Setting up React component structures.`,
        `[FRONTEND] Configuring responsive CSS variables and styling layouts.`,
        `[FRONTEND] Adding framer-motion animations for entering components.`,
        `[FRONTEND] Building terminal shell UI and live metrics display.`,
        `[FRONTEND] Integrating custom Lucide icons.`,
        `[FRONTEND] Compiling React bundle. Handoff to QA Engineer.`
      ],
      code: `import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Database, Activity, ShieldAlert, Cpu } from 'lucide-react';

export default function ${pascalName}App() {
  const [telemetry, setTelemetry] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Navigation Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur-md p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
            ${pascalName} Console
          </h1>
          <nav className="flex gap-4">
            {['dashboard', 'settings', 'logs'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={\`px-3 py-1.5 rounded-md text-sm font-semibold capitalize transition \${
                  activeTab === tab ? 'bg-violet-600/20 text-violet-400 border border-violet-500/30' : 'text-slate-400 hover:text-slate-200'
                }\`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-2 space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-lg"
          >
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Cpu className="text-cyan-400 w-5 h-5" /> Mission Control Dashboard
            </h2>
            <p className="text-sm text-slate-400">
              Active configuration: <strong>${cleanIdea}</strong>. Real-time telemetry connection is currently active.
            </p>
          </motion.div>
        </section>

        <aside className="space-y-6">
          <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-md">
            <h3 className="text-sm font-bold uppercase text-slate-400 tracking-wider mb-3">System Telemetry</h3>
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span>Database Sync</span>
                <span className="text-emerald-400 font-mono">100% Operational</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>API Latency</span>
                <span className="text-cyan-400 font-mono">18ms</span>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}`
    },
    qa: {
      role: "QA Engineer",
      avatar: "🧪",
      confidence: 99,
      fileName: "test_suite.py",
      task: "Generating automated test cases, mock API integrations, and execution assertions.",
      logs: [
        `[QA] Bootstrapping pytest framework settings...`,
        `[QA] Generating 12 endpoint validation tests.`,
        `[QA] Simulating stress test: 1,500 concurrent connections.`,
        `[QA] Executing tests against local backend instances.`,
        `[QA] Test suite passed successfully! 100% test completion (0 bugs found).`,
        `[QA] Handoff to Security Engineer for vulnerability scan.`
      ],
      code: `\"\"\"
Pytest Test Suite - ${pascalName}
\"\"\"
import pytest
from fastapi.testclient import TestClient
from backend_api import app, redis_client

client = TestClient(app)

@pytest.fixture(autouse=True)
def setup_test_db():
    # Setup test cache fixtures
    redis_client.flushdb()
    yield
    redis_client.flushdb()

def test_api_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["status"] == "online"
    assert response.json()["platform"] == "${pascalName}"

def test_create_project_validation():
    payload = {"title": "Test Project", "description": "Validator payload"}
    response = client.post("/api/projects", json=payload)
    
    assert response.status_code == 201
    data = response.json()
    assert data["id"] == 101
    assert data["title"] == "Test Project"
    
    # Assert cache layer stored data correctly
    cache_val = redis_client.get("project:cache:101")
    assert cache_val is not None

def test_missing_payload_fields():
    response = client.post("/api/projects", json={})
    assert response.status_code == 422 # Unprocessable Entity
`
    },
    security: {
      role: "Security Engineer",
      avatar: "🛡️",
      confidence: 98,
      fileName: "security_audit.md",
      task: "Auditing package vulnerability scans, SSL checks, SQL injection blocks, and JWT configs.",
      logs: [
        `[SECURITY] Running static application security testing (SAST) on ${pascalName}...`,
        `[SECURITY] Inspecting SQLAlchemy models for SQL Injection protection.`,
        `[SECURITY] Scanning third-party imports in requirements.txt.`,
        `[SECURITY] Evaluating CORS cross-site script block rules.`,
        `[SECURITY] 0 critical vulnerabilities found. 1 low-severity dependency updated.`,
        `[SECURITY] Security Audit completed: Passed. Handoff to DevOps Engineer.`
      ],
      code: `# Security Vulnerability Assessment - ${pascalName}

## 1. Static Application Security Analysis (SAST)
- **Injection Protection**: All database interactions use SQLAlchemy Parametrized Queries. Standard SQL injection is structurally prevented.
- **Cross-Site Scripting (XSS)**: Input parameters validated using strict Pydantic structures. Output HTML symbols sanitized.

## 2. Dependency Audit Report
| Package | Version | Vulnerability | Severity | Action |
|---|---|---|---|---|
| fastapi | 0.100.0 | None | - | No Action |
| uvicorn | 0.22.0 | CVE-2023-1029 | Low | Updated to 0.23.2 |
| pyjwt | 2.7.0 | None | - | Secure Signature |

## 3. JWT & Session Controls
- **Hashing Algorithm**: HMAC-SHA256
- **Key Rotation**: Enforced via AWS KMS or Local Vault Environment Injection every 30 days.
- **CORS Configuration**: Restricts access origin configurations on staging and production environments to verified domain names.`
    },
    devops: {
      role: "DevOps Engineer",
      avatar: "🚀",
      confidence: 99,
      fileName: "docker-compose.yml",
      task: "Configuring multi-stage Docker build containers, environment maps, and deployment charts.",
      logs: [
        `[DEVOPS] Drafting multi-stage Docker build for python environment.`,
        `[DEVOPS] Setting up local database networking bridge configurations.`,
        `[DEVOPS] Specifying Kubernetes deployments and service manifests.`,
        `[DEVOPS] Compiling Github Actions CI/CD workflows.`,
        `[DEVOPS] Initializing simulated Docker Container Build...`,
        `[DEVOPS] Container built. Deploying to environment: staging-v1.`,
        `[DEVOPS] Production-ready container cluster successfully deployed!`
      ],
      code: `version: "3.8"

services:
  web:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://postgres:nexuspassword@db:5432/nexusdb
      - REDIS_HOST=cache
    depends_on:
      - db
      - cache

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=nexuspassword
      - POSTGRES_DB=nexusdb
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  cache:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  pgdata:
`
    }
  };
}
