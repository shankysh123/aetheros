import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, CheckCircle, Database, Server, RefreshCw, Cpu, Code2, Terminal as TerminalIcon, ShieldAlert, Heart, Activity, Key } from 'lucide-react';
import AgentNode from './AgentNode';
import Terminal from './Terminal';
import { getSimulationData } from '../mockData';
import confetti from 'canvas-confetti';

export default function Dashboard({ initialIdea = "", onBack }) {
  const [idea, setIdea] = useState(initialIdea);
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(null);
  const [logs, setLogs] = useState([]);
  const [workspaceFiles, setWorkspaceFiles] = useState({});
  const [selectedFile, setSelectedFile] = useState(null);
  const [agentStates, setAgentStates] = useState({
    pm: { name: 'PM Node', role: 'Product Manager', avatar: '🧠', status: 'idle', confidence: 96, task: 'Waiting for project initiation...' },
    architect: { name: 'Architect Node', role: 'System Architect', avatar: '📐', status: 'idle', confidence: 98, task: 'Awaiting PRD...' },
    backend: { name: 'Backend Node', role: 'Backend Engineer', avatar: '⚙️', status: 'idle', confidence: 95, task: 'Awaiting database & schema design...' },
    frontend: { name: 'Frontend Node', role: 'Frontend Engineer', avatar: '🎨', status: 'idle', confidence: 97, task: 'Awaiting backend routes & models...' },
    qa: { name: 'QA Node', role: 'QA Engineer', avatar: '🧪', status: 'idle', confidence: 99, task: 'Awaiting code modules...' },
    security: { name: 'Security Node', role: 'Security Agent', avatar: '🛡️', status: 'idle', confidence: 98, task: 'Awaiting test validations...' },
    devops: { name: 'DevOps Node', role: 'DevOps Specialist', avatar: '🚀', status: 'idle', confidence: 99, task: 'Awaiting security clearance...' }
  });
  const [showDeploymentPreview, setShowDeploymentPreview] = useState(false);
  const [previewTab, setPreviewTab] = useState('app'); // 'app' | 'telemetry'

  const pathMap = {
    pm: "specifications/PRD.md",
    architect: "specifications/architecture.md",
    backend: "backend/backend_api.py",
    frontend: "frontend/App.jsx",
    qa: "backend/test_suite.py",
    security: "deploy/security_audit.md",
    devops: "deploy/docker-compose.yml"
  };

  useEffect(() => {
    if (initialIdea && !isRunning) {
      handleStartWorkflow(initialIdea);
    }
  }, [initialIdea]);

  const handleStartWorkflow = async (targetIdea) => {
    if (!targetIdea.trim()) return;
    setIsRunning(true);
    setShowDeploymentPreview(false);
    setWorkspaceFiles({});
    setSelectedFile(null);
    setPreviewTab('app');
    setLogs(['[SYSTEM] Initializing NEXUS autonomous workspace agent networks...']);

    setAgentStates({
      pm: { name: 'PM Node', role: 'Product Manager', avatar: '🧠', status: 'idle', confidence: 96, task: 'Waiting for project initiation...' },
      architect: { name: 'Architect Node', role: 'System Architect', avatar: '📐', status: 'idle', confidence: 98, task: 'Awaiting PRD...' },
      backend: { name: 'Backend Node', role: 'Backend Engineer', avatar: '⚙️', status: 'idle', confidence: 95, task: 'Awaiting database & schema design...' },
      frontend: { name: 'Frontend Node', role: 'Frontend Engineer', avatar: '🎨', status: 'idle', confidence: 97, task: 'Awaiting backend routes & models...' },
      qa: { name: 'QA Node', role: 'QA Engineer', avatar: '🧪', status: 'idle', confidence: 99, task: 'Awaiting code modules...' },
      security: { name: 'Security Node', role: 'Security Agent', avatar: '🛡️', status: 'idle', confidence: 98, task: 'Awaiting test validations...' },
      devops: { name: 'DevOps Node', role: 'DevOps Specialist', avatar: '🚀', status: 'idle', confidence: 99, task: 'Awaiting security clearance...' }
    });

    const dataset = getSimulationData(targetIdea);
    const steps = ['pm', 'architect', 'backend', 'frontend', 'qa', 'security', 'devops'];

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      const agentData = dataset[step];
      setActiveStep(step);

      setAgentStates(prev => ({
        ...prev,
        [step]: {
          ...prev[step],
          status: 'thinking',
          task: agentData.task
        }
      }));

      // Stream Logs to Terminal
      for (const log of agentData.logs) {
        setLogs(prev => [...prev, log]);
        await delay(500);
      }

      const filePath = pathMap[step];
      setSelectedFile(filePath);
      
      // Stream Code Output to workspace
      const lines = agentData.code.split('\n');
      let currentContent = '';
      for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
        currentContent += lines[lineIndex] + '\n';
        setWorkspaceFiles(prev => ({
          ...prev,
          [filePath]: currentContent
        }));
        await delay(Math.max(5, 20 - lines.length));
      }

      setAgentStates(prev => ({
        ...prev,
        [step]: {
          ...prev[step],
          status: 'done',
          task: `Successfully compiled and generated ${agentData.fileName}`
        }
      }));

      setLogs(prev => [...prev, `[SYSTEM] Workspace node [${agentData.role}] finished successfully.`]);
      await delay(600);
    }

    setActiveStep(null);
    setIsRunning(false);
    setLogs(prev => [...prev, '[SYSTEM] All agent compile threads completed. Launching deployment target.']);
    
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#00f0ff', '#ffffff', '#0284c7']
    });

    setShowDeploymentPreview(true);
  };

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  // Coordinates for Simplified Arc graph
  const agentCoordinates = {
    pm: { x: 80, y: 70 },
    architect: { x: 220, y: 130 },
    backend: { x: 360, y: 70 },
    frontend: { x: 500, y: 130 },
    qa: { x: 360, y: 200 },
    security: { x: 220, y: 200 },
    devops: { x: 80, y: 200 }
  };

  const drawPath = (from, to) => {
    const start = agentCoordinates[from];
    const end = agentCoordinates[to];
    return `M ${start.x} ${start.y} C ${(start.x + end.x) / 2} ${start.y}, ${(start.x + end.x) / 2} ${end.y}, ${end.x} ${end.y}`;
  };

  // Render Simulated App UI Preview inside browser viewport
  const renderSimulatedAppPreview = () => {
    const normalizedIdea = idea.toLowerCase();
    
    if (normalizedIdea.includes('health') || normalizedIdea.includes('medic') || normalizedIdea.includes('doctor')) {
      // Healthcare Platform
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', height: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Heart size={16} style={{ color: '#ef4444' }} /> Patient Diagnostic Portal
            </h3>
            <span style={{ fontSize: '10px', background: 'rgba(239, 68, 68, 0.1)', padding: '2px 8px', borderRadius: '4px', color: '#ef4444' }}>
              Vitals Syncing
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            <div className="glass-panel" style={{ padding: '10px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-muted)' }}>PATIENTS</span>
              <h5 style={{ fontSize: '14px', margin: '2px 0' }}>148 Active</h5>
            </div>
            <div className="glass-panel" style={{ padding: '10px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-muted)' }}>AI DIAGNOSIS</span>
              <h5 style={{ fontSize: '14px', margin: '2px 0', color: 'var(--color-primary)' }}>99.4% Accurate</h5>
            </div>
            <div className="glass-panel" style={{ padding: '10px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-muted)' }}>EHR DATABASE</span>
              <h5 style={{ fontSize: '14px', margin: '2px 0', color: '#10b981' }}>Operational</h5>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '12px', flex: 1, overflowY: 'auto' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)' }}>LIVE DIAGNOSTIC LOGS</span>
            <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
              <div>[12:59:02] Analyzed patient #EHR-908. Condition: Stable.</div>
              <div style={{ color: 'var(--color-primary)' }}>[12:59:10] Diagnostic warning: irregular telemetry detected on patient #EHR-442.</div>
            </div>
          </div>
        </div>
      );
    } else if (normalizedIdea.includes('gym') || normalizedIdea.includes('workout') || normalizedIdea.includes('fitness') || normalizedIdea.includes('health')) {
      // Fitness Platform
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', height: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Activity size={16} style={{ color: '#10b981' }} /> Fitness Analytics Hub
            </h3>
            <span style={{ fontSize: '10px', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: '4px', color: '#10b981' }}>
              GPS Live
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            <div className="glass-panel" style={{ padding: '10px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-muted)' }}>ACTIVE CALORIES</span>
              <h5 style={{ fontSize: '14px', margin: '2px 0', color: '#10b981' }}>740 kcal</h5>
            </div>
            <div className="glass-panel" style={{ padding: '10px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-muted)' }}>DAILY STEPS</span>
              <h5 style={{ fontSize: '14px', margin: '2px 0' }}>11,402</h5>
            </div>
            <div className="glass-panel" style={{ padding: '10px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-muted)' }}>HEART RATE</span>
              <h5 style={{ fontSize: '14px', margin: '2px 0', color: '#ef4444' }}>68 bpm</h5>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '12px', flex: 1, overflowY: 'auto' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)' }}>WORKOUT SESSIONS</span>
            <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
              <div>08:30 AM - Morning Cardio (Run) - 45 mins.</div>
              <div style={{ color: 'var(--color-primary)' }}>12:45 PM - Strength Training (Core) - 30 mins.</div>
            </div>
          </div>
        </div>
      );
    } else {
      // Generic SaaS Platform
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', height: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Key size={16} style={{ color: 'var(--color-primary)' }} /> Developer Keys API Console
            </h3>
            <span style={{ fontSize: '10px', background: 'rgba(0, 240, 255, 0.1)', padding: '2px 8px', borderRadius: '4px', color: 'var(--color-primary)' }}>
              Gateway Online
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            <div className="glass-panel" style={{ padding: '10px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-muted)' }}>API CALLS</span>
              <h5 style={{ fontSize: '14px', margin: '2px 0' }}>12,854 / min</h5>
            </div>
            <div className="glass-panel" style={{ padding: '10px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-muted)' }}>AVG LATENCY</span>
              <h5 style={{ fontSize: '14px', margin: '2px 0', color: 'var(--color-primary)' }}>14.2 ms</h5>
            </div>
            <div className="glass-panel" style={{ padding: '10px', fontSize: '11px' }}>
              <span style={{ color: 'var(--text-muted)' }}>SSL VERIFIED</span>
              <h5 style={{ fontSize: '14px', margin: '2px 0', color: '#10b981' }}>Secure</h5>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '12px', flex: 1, overflowY: 'auto' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, color: 'var(--text-muted)' }}>CLIENT TOKEN REQUESTS</span>
            <div style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
              <div>[API-REQ] client_credentials token request validated.</div>
              <div style={{ color: '#10b981' }}>[API-REQ] GET /api/v1/telemetry 200 OK (11ms).</div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div style={{
      position: 'relative',
      zIndex: 1,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--bg-primary)',
      color: 'var(--text-primary)'
    }}>
      
      {/* Top control bar */}
      <header style={{
        height: '60px',
        background: '#08090f',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button id="nav-back-btn" onClick={onBack} style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '6px',
            color: 'var(--text-secondary)',
            fontSize: '12px',
            fontWeight: 600,
            padding: '6px 12px',
            cursor: 'pointer'
          }}>
            ← Back
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontWeight: 700, fontSize: '15px', color: '#fff' }}>NEXUS MISSION CONTROL</span>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>
              v1.0.0-sandbox
            </span>
          </div>
        </div>

        {/* Input Bar */}
        <div style={{ display: 'flex', gap: '10px', width: '420px' }}>
          <input
            id="dashboard-input"
            type="text"
            placeholder="Describe your startup idea..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            disabled={isRunning}
            style={{
              flex: 1,
              background: '#020306',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '6px',
              padding: '6px 12px',
              color: '#fff',
              fontSize: '12px',
              outline: 'none'
            }}
          />
          <button
            id="dashboard-launch-btn"
            onClick={() => handleStartWorkflow(idea)}
            disabled={isRunning || !idea.trim()}
            className="btn-primary"
            style={{ padding: '6px 16px', fontSize: '12px', borderRadius: '6px' }}
          >
            {isRunning ? 'Running...' : 'Initialize'}
            {isRunning ? <RefreshCw size={12} className="animate-spin" style={{ animation: 'spin 2s linear infinite' }} /> : <Play size={12} />}
          </button>
        </div>

        <div style={{ display: 'flex', gap: '20px', fontSize: '11px', color: 'var(--text-secondary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Cpu size={14} style={{ color: 'var(--color-primary)' }} />
            <span>Telemetry: <strong style={{ color: '#fff' }}>100%</strong></span>
          </div>
        </div>
      </header>

      {/* Main split grid */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '280px 1fr', overflow: 'hidden' }}>
        
        {/* Left Panel: Agent Nodes */}
        <div style={{
          borderRight: '1px solid rgba(255, 255, 255, 0.05)',
          background: 'rgba(8, 9, 15, 0.4)',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          padding: '12px',
          gap: '10px'
        }}>
          <h3 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '2px' }}>
            AI Software Engineers
          </h3>
          {Object.entries(agentStates).map(([key, agent]) => (
            <AgentNode
              key={key}
              name={agent.name}
              role={agent.role}
              avatar={agent.avatar}
              status={agent.status}
              confidence={agent.confidence}
              task={agent.task}
              isActive={activeStep === key || selectedFile === pathMap[key]}
              onClick={() => {
                const filePath = pathMap[key];
                if (workspaceFiles[filePath]) {
                  setSelectedFile(filePath);
                }
              }}
            />
          ))}
        </div>

        {/* Right Panel: Workspace Center Console */}
        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* Top Half: SVG Architecture Pipeline Graph */}
          <div style={{
            height: '42%',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.04) 0%, transparent 65%)',
            padding: '10px',
            position: 'relative'
          }}>
            <svg
              viewBox="0 0 580 250"
              style={{ width: '90%', maxHeight: '200px', overflow: 'visible' }}
            >
              <defs>
                <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              <g fill="none" strokeWidth="2">
                {/* PM -> Architect */}
                <path d={drawPath('pm', 'architect')} 
                      className={activeStep === 'pm' ? "flow-line" : ""}
                      stroke={activeStep === 'pm' || activeStep === 'architect' ? 'var(--color-primary)' : 'rgba(255,255,255,0.06)'} />
                {activeStep === 'pm' && (
                  <circle r="4.5" fill="var(--color-secondary)" filter="url(#neonGlow)">
                    <animateMotion dur="1s" repeatCount="indefinite" path={drawPath('pm', 'architect')} />
                  </circle>
                )}

                {/* Architect -> Backend */}
                <path d={drawPath('architect', 'backend')} 
                      className={activeStep === 'architect' ? "flow-line" : ""}
                      stroke={activeStep === 'architect' || activeStep === 'backend' ? 'var(--color-primary)' : 'rgba(255,255,255,0.06)'} />
                {activeStep === 'architect' && (
                  <circle r="4.5" fill="var(--color-secondary)" filter="url(#neonGlow)">
                    <animateMotion dur="1s" repeatCount="indefinite" path={drawPath('architect', 'backend')} />
                  </circle>
                )}

                {/* Backend -> Frontend */}
                <path d={drawPath('backend', 'frontend')} 
                      className={activeStep === 'backend' ? "flow-line" : ""}
                      stroke={activeStep === 'backend' || activeStep === 'frontend' ? 'var(--color-primary)' : 'rgba(255,255,255,0.06)'} />
                {activeStep === 'backend' && (
                  <circle r="4.5" fill="var(--color-secondary)" filter="url(#neonGlow)">
                    <animateMotion dur="1s" repeatCount="indefinite" path={drawPath('backend', 'frontend')} />
                  </circle>
                )}

                {/* Frontend -> QA */}
                <path d={drawPath('frontend', 'qa')} 
                      className={activeStep === 'frontend' ? "flow-line" : ""}
                      stroke={activeStep === 'frontend' || activeStep === 'qa' ? 'var(--color-primary)' : 'rgba(255,255,255,0.06)'} />
                {activeStep === 'frontend' && (
                  <circle r="4.5" fill="var(--color-secondary)" filter="url(#neonGlow)">
                    <animateMotion dur="1s" repeatCount="indefinite" path={drawPath('frontend', 'qa')} />
                  </circle>
                )}

                {/* QA -> Security */}
                <path d={drawPath('qa', 'security')} 
                      className={activeStep === 'qa' ? "flow-line" : ""}
                      stroke={activeStep === 'qa' || activeStep === 'security' ? 'var(--color-primary)' : 'rgba(255,255,255,0.06)'} />
                {activeStep === 'qa' && (
                  <circle r="4.5" fill="var(--color-secondary)" filter="url(#neonGlow)">
                    <animateMotion dur="1s" repeatCount="indefinite" path={drawPath('qa', 'security')} />
                  </circle>
                )}

                {/* Security -> DevOps */}
                <path d={drawPath('security', 'devops')} 
                      className={activeStep === 'security' ? "flow-line" : ""}
                      stroke={activeStep === 'security' || activeStep === 'devops' ? 'var(--color-primary)' : 'rgba(255,255,255,0.06)'} />
                {activeStep === 'security' && (
                  <circle r="4.5" fill="var(--color-secondary)" filter="url(#neonGlow)">
                    <animateMotion dur="1s" repeatCount="indefinite" path={drawPath('security', 'devops')} />
                  </circle>
                )}

                {/* DevOps -> PM */}
                <path d={drawPath('devops', 'pm')} 
                      className={activeStep === 'devops' ? "flow-line" : ""}
                      stroke={activeStep === 'devops' ? 'var(--color-primary)' : 'rgba(255,255,255,0.06)'} />
                {activeStep === 'devops' && (
                  <circle r="4.5" fill="var(--color-secondary)" filter="url(#neonGlow)">
                    <animateMotion dur="1s" repeatCount="indefinite" path={drawPath('devops', 'pm')} />
                  </circle>
                )}
              </g>

              {/* Agent Nodes */}
              {Object.entries(agentCoordinates).map(([key, coord]) => {
                const state = agentStates[key];
                const isCurrent = activeStep === key;
                const isCompleted = state.status === 'done';

                let nodeStroke = 'rgba(255,255,255,0.1)';
                if (isCurrent) nodeStroke = 'var(--color-primary)';
                else if (isCompleted) nodeStroke = '#10b981';

                return (
                  <g key={key} transform={`translate(${coord.x}, ${coord.y})`}>
                    {isCurrent && (
                      <circle r="28" fill="rgba(0,240,255,0.12)" stroke="none" filter="url(#neonGlow)" />
                    )}
                    <circle
                      r="20"
                      fill="#08090f"
                      stroke={nodeStroke}
                      strokeWidth={isCurrent ? 2.5 : 1}
                      style={{ transition: 'var(--transition-smooth)' }}
                    />
                    {isCurrent && (
                      <circle r="3" fill="var(--color-primary)" cy="-12" />
                    )}
                    <text textAnchor="middle" y="5" fontSize="13" style={{ userSelect: 'none' }}>
                      {state.avatar}
                    </text>
                    <text
                      y="32"
                      textAnchor="middle"
                      fill={isCurrent ? '#fff' : 'var(--text-secondary)'}
                      fontSize="9.5"
                      fontWeight={isCurrent ? 700 : 500}
                    >
                      {state.role}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bottom Half: Side-by-Side Source Code Editor & Live Logs Terminal */}
          <div style={{ height: '58%', display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden' }}>
            
            {/* Left Box: Code Editor */}
            <div style={{
              borderRight: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              flexDirection: 'column',
              background: '#020203',
              overflow: 'hidden'
            }}>
              <div style={{
                padding: '8px 16px',
                background: '#08090f',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-secondary)',
                fontSize: '11px'
              }}>
                <Code2 size={13} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontFamily: 'var(--font-mono)' }}>
                  {selectedFile ? `workspace://${selectedFile}` : 'Source Code Editor'}
                </span>
              </div>
              <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '16px',
                fontFamily: 'var(--font-mono)',
                fontSize: '11.5px',
                lineHeight: 1.55,
                color: '#e4e4e7',
                position: 'relative'
              }}>
                {isRunning && <div className="scanline" />}
                
                {selectedFile && workspaceFiles[selectedFile] ? (
                  <pre style={{ margin: 0 }}>
                    <code>
                      {workspaceFiles[selectedFile].split('\n').map((line, idx) => (
                        <div key={idx} style={{ display: 'flex' }}>
                          <span style={{
                            width: '24px',
                            display: 'inline-block',
                            color: 'var(--text-muted)',
                            userSelect: 'none',
                            textAlign: 'right',
                            paddingRight: '8px'
                          }}>{idx + 1}</span>
                          <span>{line}</span>
                        </div>
                      ))}
                    </code>
                  </pre>
                ) : (
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    color: 'var(--text-muted)',
                    gap: '6px',
                    textAlign: 'center'
                  }}>
                    <Code2 size={24} style={{ color: 'var(--color-primary)' }} />
                    <span style={{ fontSize: '11px' }}>Select an active agent sidebar card to view compiled code.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Box: Live Terminal Logs */}
            <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{
                padding: '8px 16px',
                background: '#08090f',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-secondary)',
                fontSize: '11px'
              }}>
                <TerminalIcon size={13} style={{ color: 'var(--color-primary)' }} />
                <span style={{ fontFamily: 'var(--font-mono)' }}>Workspace Logs</span>
              </div>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <Terminal logs={logs} />
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Deployment Preview Modal Overlay */}
      <AnimatePresence>
        {showDeploymentPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              zIndex: 1000,
              background: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              style={{
                width: '90%',
                maxWidth: '750px',
                height: '75vh',
                background: '#08090f',
                border: '1px solid rgba(0, 240, 255, 0.3)',
                boxShadow: '0 0 25px rgba(0, 240, 255, 0.25)',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden'
              }}
            >
              {/* Modal Header */}
              <div style={{
                padding: '14px 20px',
                background: '#0f111a',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle size={18} style={{ color: '#10b981' }} />
                  <h3 style={{ fontSize: '14px', fontWeight: 600 }}>Sandbox Deployed</h3>
                </div>
                <button
                  id="modal-close-btn"
                  onClick={() => setShowDeploymentPreview(false)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    fontSize: '16px'
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Simulated Client Application Preview Window */}
              <div style={{ flex: 1, padding: '20px', overflowY: 'auto', background: '#020306' }}>
                <div style={{
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '8px',
                  background: '#08090f',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden'
                }}>
                  {/* Browser Bar */}
                  <div style={{
                    padding: '8px 12px',
                    background: '#0f111a',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    justifyContent: 'space-between'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                      <div style={{ display: 'flex', gap: '5px' }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ef4444' }}></span>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#fbbf24' }}></span>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }}></span>
                      </div>
                      <a 
                        id="modal-hosted-link"
                        href="#/sandbox"
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          flex: 1,
                          maxWidth: '450px',
                          background: '#020306',
                          borderRadius: '3px',
                          padding: '3.5px 10px',
                          fontSize: '10px',
                          color: 'var(--color-primary)',
                          fontFamily: 'var(--font-mono)',
                          textDecoration: 'underline',
                          cursor: 'pointer',
                          display: 'block',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        http://localhost:5173/#/sandbox
                      </a>
                    </div>
                    {/* Simulated Toggles */}
                    <div style={{ display: 'flex', gap: '5px' }}>
                      <button 
                        id="preview-tab-app"
                        onClick={() => setPreviewTab('app')}
                        style={{
                          background: previewTab === 'app' ? 'rgba(255,255,255,0.06)' : 'transparent',
                          border: 'none',
                          color: previewTab === 'app' ? '#fff' : 'var(--text-muted)',
                          fontSize: '10px',
                          padding: '3px 8px',
                          borderRadius: '3px',
                          cursor: 'pointer'
                        }}
                      >
                        App
                      </button>
                      <button 
                        id="preview-tab-telemetry"
                        onClick={() => setPreviewTab('telemetry')}
                        style={{
                          background: previewTab === 'telemetry' ? 'rgba(255,255,255,0.06)' : 'transparent',
                          border: 'none',
                          color: previewTab === 'telemetry' ? '#fff' : 'var(--text-muted)',
                          fontSize: '10px',
                          padding: '3px 8px',
                          borderRadius: '3px',
                          cursor: 'pointer'
                        }}
                      >
                        Telemetry
                      </button>
                    </div>
                  </div>

                  {/* Browser Content */}
                  <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
                    {previewTab === 'app' ? (
                      /* Live Custom App Mock */
                      renderSimulatedAppPreview()
                    ) : (
                      /* Live Database Telemetry Logs */
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', height: '100%' }}>
                        <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                          <h1 className="text-gradient" style={{ fontSize: '20px', fontWeight: 600 }}>
                            {idea} Telemetry
                          </h1>
                          <span style={{
                            fontSize: '10px',
                            background: 'rgba(16, 185, 129, 0.08)',
                            border: '1px solid rgba(16, 185, 129, 0.25)',
                            borderRadius: '10px',
                            padding: '3px 10px',
                            color: '#10b981',
                            fontWeight: 600
                          }}>
                            Live Environment
                          </span>
                        </div>

                        <div style={{
                          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                          display: 'grid',
                          gap: '15px'
                        }}>
                          <div className="glass-panel" style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>DATABASE STATUS</span>
                            <h4 style={{ fontSize: '13px', fontWeight: 600 }} className="text-emerald-400">Connected</h4>
                          </div>
                          <div className="glass-panel" style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>WEBSOCKET LATENCY</span>
                            <h4 style={{ fontSize: '13px', fontWeight: 600 }}>14 ms</h4>
                          </div>
                          <div className="glass-panel" style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>DOCKER STATUS</span>
                            <h4 style={{ fontSize: '13px', fontWeight: 600 }} className="text-cyan-400">staging-v1.0</h4>
                          </div>
                        </div>

                        <div className="glass-panel" style={{ padding: '16px', flex: 1 }}>
                          <h4 style={{ fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>Sandbox Verification Report</h4>
                          <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                            Epic specs, SQLAlchemy models, FastAPI router code, pytest suite, and docker-compose configurations are ready. The simulated server clusters are operational.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div style={{
                padding: '12px 20px',
                background: '#0f111a',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px'
              }}>
                <button
                  id="modal-redeploy-btn"
                  className="btn-secondary"
                  onClick={() => handleStartWorkflow(idea)}
                  style={{ fontSize: '11px', padding: '6px 12px', borderRadius: '4px' }}
                >
                  Re-deploy
                </button>
                <button
                  id="modal-view-code-btn"
                  className="btn-primary"
                  onClick={() => setShowDeploymentPreview(false)}
                  style={{ fontSize: '11px', padding: '6px 12px', borderRadius: '4px' }}
                >
                  View Code
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
