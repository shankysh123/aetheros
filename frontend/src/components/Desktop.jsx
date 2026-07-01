import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity, Cpu, Shield, Database, Send, Play, Terminal as TermIcon,
  Mic, Sparkles, Folder, Calendar as CalIcon, Mail, Info, CreditCard,
  BookOpen, Settings as SetIcon, Lock, Search, Heart, RefreshCw, HardDrive, HelpCircle
} from 'lucide-react';
import WindowFrame from './WindowFrame';
import { AvatarScene } from './ThreeScene';

export default function Desktop({ onLock }) {
  // 1. WINDOW STATES
  const [windows, setWindows] = useState({
    dashboard: { id: 'dashboard', title: 'Dashboard & Cockpit', isOpen: true, isMinimized: false, isMaximized: false, width: 780, height: 480, x: 50, y: 60 },
    twin: { id: 'twin', title: 'Digital Twin Chat', isOpen: false, isMinimized: false, isMaximized: false, width: 680, height: 460, x: 260, y: 90 },
    memory: { id: 'memory', title: 'Cognitive Memory Matrix', isOpen: false, isMinimized: false, isMaximized: false, width: 620, height: 420, x: 380, y: 120 },
    voice: { id: 'voice', title: 'Voice AI Terminal', isOpen: false, isMinimized: false, isMaximized: false, width: 500, height: 350, x: 420, y: 160 },
    knowledge: { id: 'knowledge', title: 'Knowledge Vault RAG', isOpen: false, isMinimized: false, isMaximized: false, width: 700, height: 460, x: 280, y: 70 },
    coding: { id: 'coding', title: 'Coding Assistant IDE', isOpen: false, isMinimized: false, isMaximized: false, width: 800, height: 500, x: 120, y: 80 },
    calendar: { id: 'calendar', title: 'Calendar Agenda Agent', isOpen: false, isMinimized: false, isMaximized: false, width: 550, height: 400, x: 400, y: 140 },
    email: { id: 'email', title: 'Autonomous Email Client', isOpen: false, isMinimized: false, isMaximized: false, width: 640, height: 420, x: 320, y: 110 },
    analytics: { id: 'analytics', title: 'System Analytics Performance', isOpen: false, isMinimized: false, isMaximized: false, width: 600, height: 400, x: 440, y: 180 },
    settings: { id: 'settings', title: 'Operator Settings Config', isOpen: false, isMinimized: false, isMaximized: false, width: 520, height: 440, x: 480, y: 130 },
    pricing: { id: 'pricing', title: 'Licensing Hologram Tiers', isOpen: false, isMinimized: false, isMaximized: false, width: 620, height: 420, x: 300, y: 150 },
    docs: { id: 'docs', title: 'System Command Manual', isOpen: false, isMinimized: false, isMaximized: false, width: 650, height: 450, x: 350, y: 100 },
    features: { id: 'features', title: 'Autonomous Agent Pipeline', isOpen: false, isMinimized: false, isMaximized: false, width: 620, height: 420, x: 200, y: 130 },
    landing: { id: 'landing', title: 'Introduction Guide', isOpen: false, isMinimized: false, isMaximized: false, width: 500, height: 400, x: 150, y: 120 }
  });

  const [focusStack, setFocusStack] = useState([
    'dashboard', 'twin', 'memory', 'voice', 'knowledge', 'coding',
    'calendar', 'email', 'analytics', 'settings', 'pricing', 'docs', 'features', 'landing'
  ]);

  // 2. BACKEND & WEBSOCKET SIMULATOR
  const [logs, setLogs] = useState([
    '[SYSTEM] AetherOS Workspace online.',
    '[SYSTEM] Resilient memory buffers allocated.',
    '[SYSTEM] Local SQLite connection active. Ready to ingest telemetry streams.'
  ]);

  const [agentStates, setAgentStates] = useState({
    pm: { name: 'PM Node', role: 'Product Manager', avatar: '🧠', status: 'idle', confidence: 96, task: 'Idle' },
    architect: { name: 'Architect Node', role: 'System Architect', avatar: '📐', status: 'idle', confidence: 98, task: 'Idle' },
    backend: { name: 'Backend Node', role: 'Backend Engineer', avatar: '⚙️', status: 'idle', confidence: 95, task: 'Idle' },
    frontend: { name: 'Frontend Node', role: 'Frontend Engineer', avatar: '🎨', status: 'idle', confidence: 97, task: 'Idle' },
    qa: { name: 'QA Node', role: 'QA Engineer', avatar: '🧪', status: 'idle', confidence: 99, task: 'Idle' },
    security: { name: 'Security Node', role: 'Security Agent', avatar: '🛡️', status: 'idle', confidence: 98, task: 'Idle' },
    devops: { name: 'DevOps Node', role: 'DevOps Specialist', avatar: '🚀', status: 'idle', confidence: 99, task: 'Idle' }
  });

  const [idea, setIdea] = useState('Build an AI SaaS platform');
  const [isRunning, setIsRunning] = useState(false);
  const [wsConnected, setWsConnected] = useState(false);
  const wsRef = useRef(null);

  // 3. DIGITAL TWIN STATES
  const [chatMessages, setChatMessages] = useState([
    { role: 'twin', text: 'Core twin synapse established. I am ready to sync. Ask me anything, check my memory timeline, or schedule calendar events.' }
  ]);
  const [inputText, setInputText] = useState('');
  const [twinConfig, setTwinConfig] = useState({
    name: 'AetherTwin',
    personality_profile: 'Highly analytical, precise, futuristic, proactive.',
    custom_instructions: 'Prioritize execution velocity and security validation.',
    emotional_state: 'Calm / Focused',
    wake_word: 'Aether'
  });
  const [twinAvatarState, setTwinAvatarState] = useState('idle'); // idle | thinking | speaking

  // 4. MEMORY STATES
  const [memories, setMemories] = useState([]);
  const [newMemory, setNewMemory] = useState('');
  const [newMemoryImportance, setNewMemoryImportance] = useState(7);
  const [newMemoryType, setNewMemoryType] = useState('semantic');
  const [decayFactor, setDecayFactor] = useState(0.05);

  // 5. CALENDAR EVENTS
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDesc, setNewEventDesc] = useState('');

  // 6. EMAILS
  const [emails, setEmails] = useState([]);
  const [selectedEmail, setSelectedEmail] = useState(null);

  // 7. RAG KNOWLEDGE VAULT
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRagNode, setActiveRagNode] = useState(null);
  const [uploadedFiles, setUploadedFiles] = useState([
    { name: 'PRD_Spec_Core.pdf', size: '1.2 MB', type: 'PDF' },
    { name: 'Schema_Database.sql', size: '24 KB', type: 'Database' }
  ]);

  // 8. CODING ASSISTANT IDE
  const [activeFile, setActiveFile] = useState('main.py');
  const [isCompilingCode, setIsCompilingCode] = useState(false);
  const [codeContent, setCodeContent] = useState(`import os
from fastapi import FastAPI

app = FastAPI()

@app.get("/api/v1/health")
def health_check():
    return {"status": "fully_operational", "core": "AetherOS"}
`);

  // 9. COMMAND PALETTE
  const [showPalette, setShowPalette] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');
  const [sysTime, setSysTime] = useState('');

  // Initialize System Time
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setSysTime(now.toTimeString().split(' ')[0] + ' ' + now.toLocaleDateString());
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcut for Command Palette (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowPalette(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // WebSocket Connection & Logs
  useEffect(() => {
    const connectWS = () => {
      const host = window.location.hostname || 'localhost';
      const wsUrl = `ws://${host}:8000/api/ws/telemetry`;
      const ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        setWsConnected(true);
        setLogs(prev => [...prev, '[SYSTEM] Telemetry WebSocket channel verified: CONNECTED.']);
      };

      ws.onclose = () => {
        setWsConnected(false);
        setLogs(prev => [...prev, '[SYSTEM] Telemetry WebSocket channel closed. Falling back to internal logs.']);
        // Auto-retry connection in 10s
        setTimeout(connectWS, 10000);
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          if (data.type === 'log') {
            setLogs(prev => [...prev, data.message].slice(-100)); // Cap logs
          } else if (data.type === 'agent_state') {
            setAgentStates(prev => ({
              ...prev,
              [data.agent]: {
                ...prev[data.agent],
                status: data.status,
                task: data.task
              }
            }));
          } else if (data.type === 'workflow_complete') {
            setIsRunning(false);
            setLogs(prev => [...prev, `[SYSTEM] ${data.message}`]);
          }
        } catch (e) {
          setLogs(prev => [...prev, event.data].slice(-100));
        }
      };

      wsRef.current = ws;
    };

    connectWS();
    fetchInitialData();

    return () => {
      if (wsRef.current) wsRef.current.close();
    };
  }, []);

  const fetchInitialData = async () => {
    try {
      const host = window.location.hostname || 'localhost';
      // Config
      const configRes = await fetch(`http://${host}:8000/api/twin/config`);
      if (configRes.ok) {
        const configData = await configRes.json();
        setTwinConfig(configData);
      }
      // Memories
      const memRes = await fetch(`http://${host}:8000/api/twin/memories`);
      if (memRes.ok) {
        const memData = await memRes.json();
        setMemories(memData);
      }
      // Calendar
      const calRes = await fetch(`http://${host}:8000/api/twin/calendar`);
      if (calRes.ok) {
        const calData = await calRes.json();
        setCalendarEvents(calData);
      }
      // Emails
      const emailRes = await fetch(`http://${host}:8000/api/twin/emails`);
      if (emailRes.ok) {
        const emailData = await emailRes.json();
        setEmails(emailData);
      }
    } catch (e) {
      console.warn("Failed to load starting data. Falling back to dynamic mock state.", e);
    }
  };

  const handleLaunchWorkflow = () => {
    if (!idea.trim() || isRunning) return;
    setIsRunning(true);
    setLogs(prev => [...prev, `[SYSTEM] Bootstrapping workflow agent network for idea: "${idea}"...`]);

    if (wsConnected && wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ action: 'start_workflow', idea: idea }));
    } else {
      // Fallback local simulation in case backend is offline
      runLocalSimulation();
    }
  };

  const runLocalSimulation = async () => {
    const steps = ['pm', 'architect', 'backend', 'frontend', 'qa', 'security', 'devops'];
    const mockTaskLogs = {
      pm: ["[PM] Ingesting parameters...", "[PM] Creating spec PRD.md..."],
      architect: ["[ARCHITECT] Syncing modules layout...", "[ARCHITECT] Structuring architecture.md..."],
      backend: ["[BACKEND] Generating routes...", "[BACKEND] Saving schema models.py..."],
      frontend: ["[FRONTEND] Rendering main controls...", "[FRONTEND] Syncing components..."],
      qa: ["[QA] Formulating unit assertions...", "[QA] Pytest verification completed."],
      security: ["[SECURITY] Analyzing dependencies...", "[SECURITY] Security scan: zero violations."],
      devops: ["[DEVOPS] Initializing Docker compose...", "[DEVOPS] Platform staging online!"]
    };

    for (const step of steps) {
      setAgentStates(prev => ({
        ...prev,
        [step]: { ...prev[step], status: 'thinking', task: 'Executing telemetry thread...' }
      }));
      await new Promise(r => setTimeout(r, 600));

      for (const log of mockTaskLogs[step]) {
        setLogs(prev => [...prev, log]);
        await new Promise(r => setTimeout(r, 450));
      }

      setAgentStates(prev => ({
        ...prev,
        [step]: { ...prev[step], status: 'done', task: 'Compilation success.' }
      }));
      await new Promise(r => setTimeout(r, 400));
    }

    setIsRunning(false);
    setLogs(prev => [...prev, "[SYSTEM] Local compilation sequence complete. Staging active."]);
  };

  // Window Focus Helpers
  const handleFocusWindow = (windowId) => {
    setFocusStack(prev => {
      const filtered = prev.filter(id => id !== windowId);
      return [...filtered, windowId];
    });
    setWindows(prev => ({
      ...prev,
      [windowId]: { ...prev[windowId], isOpen: true, isMinimized: false }
    }));
  };

  const handleToggleWindow = (windowId) => {
    setWindows(prev => {
      const win = prev[windowId];
      if (!win.isOpen) {
        handleFocusWindow(windowId);
        return { ...prev, [windowId]: { ...win, isOpen: true, isMinimized: false } };
      } else if (win.isMinimized) {
        handleFocusWindow(windowId);
        return { ...prev, [windowId]: { ...win, isMinimized: false } };
      } else if (focusStack[focusStack.length - 1] === windowId) {
        return { ...prev, [windowId]: { ...win, isMinimized: true } };
      } else {
        handleFocusWindow(windowId);
        return prev;
      }
    });
  };

  const handleCloseWindow = (windowId) => {
    setWindows(prev => ({
      ...prev,
      [windowId]: { ...prev[windowId], isOpen: false }
    }));
  };

  const handleMinimizeWindow = (windowId) => {
    setWindows(prev => ({
      ...prev,
      [windowId]: { ...prev[windowId], isMinimized: true }
    }));
  };

  const handleMaximizeWindow = (windowId) => {
    setWindows(prev => ({
      ...prev,
      [windowId]: { ...prev[windowId], isMaximized: !prev[windowId].isMaximized }
    }));
  };

  // 10. API INTEGRATIONS - DIGITAL TWIN CHAT
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = { role: 'user', text: inputText };
    setChatMessages(prev => [...prev, userMsg]);
    setInputText('');
    setTwinAvatarState('thinking');

    try {
      const host = window.location.hostname || 'localhost';
      const chatRes = await fetch(`http://${host}:8000/api/twin/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.text })
      });

      if (chatRes.ok) {
        const data = await chatRes.json();
        setTwinAvatarState('speaking');
        setChatMessages(prev => [...prev, { role: 'twin', text: data.reply }]);
        
        // Simulating speech length
        setTimeout(() => {
          setTwinAvatarState('idle');
        }, Math.min(4000, data.reply.length * 40));
      } else {
        throw new Error("Chat api failed");
      }
    } catch (err) {
      // Offline fallback
      setTimeout(() => {
        setTwinAvatarState('speaking');
        let fallbackReply = `SYNAPSE OFFLINE: I processed your directive, but my FastAPI connections are temporarily lagging. However, my local database engine remains active.`;
        if (userMsg.text.toLowerCase().includes('memory')) {
          fallbackReply = `Under cognitive cache, I find ${memories.length} memory nodes. Memory decay coefficient currently adjusted to ${decayFactor}.`;
        }
        setChatMessages(prev => [...prev, { role: 'twin', text: fallbackReply }]);
        setTimeout(() => setTwinAvatarState('idle'), 2500);
      }, 800);
    }
  };

  // 11. API INTEGRATIONS - MEMORIES
  const handleAddMemory = async (e) => {
    e.preventDefault();
    if (!newMemory.trim()) return;

    const payload = {
      content: newMemory,
      importance: Number(newMemoryImportance),
      type: newMemoryType,
      decay_rate: 0.05
    };

    try {
      const host = window.location.hostname || 'localhost';
      const res = await fetch(`http://${host}:8000/api/twin/memories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const fresh = await res.json();
        setMemories(prev => [fresh, ...prev]);
        setNewMemory('');
      } else {
        throw new Error();
      }
    } catch (err) {
      // Offline fallback
      const offlineMem = {
        id: Date.now(),
        content: payload.content,
        importance: payload.importance,
        type: payload.type,
        created_at: new Date().toISOString()
      };
      setMemories(prev => [offlineMem, ...prev]);
      setNewMemory('');
    }
  };

  const handleDeleteMemory = async (id) => {
    try {
      const host = window.location.hostname || 'localhost';
      const res = await fetch(`http://${host}:8000/api/twin/memories/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setMemories(prev => prev.filter(m => m.id !== id));
      } else {
        throw new Error();
      }
    } catch (err) {
      setMemories(prev => prev.filter(m => m.id !== id));
    }
  };

  // 12. API INTEGRATIONS - CALENDAR
  const handleAddEvent = async (e) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;

    const now = new Date();
    const future = new Date(now.getTime() + 60 * 60 * 1000);
    const payload = {
      title: newEventTitle,
      description: newEventDesc,
      start_time: now.toISOString(),
      end_time: future.toISOString(),
      is_conflict: Math.random() > 0.6 ? 1.0 : 0.0,
      attendees: "PM Agent, Twin Operator"
    };

    try {
      const host = window.location.hostname || 'localhost';
      const res = await fetch(`http://${host}:8000/api/twin/calendar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const fresh = await res.json();
        setCalendarEvents(prev => [...prev, fresh]);
        setNewEventTitle('');
        setNewEventDesc('');
      } else {
        throw new Error();
      }
    } catch (e) {
      setCalendarEvents(prev => [...prev, { ...payload, id: Date.now() }]);
      setNewEventTitle('');
      setNewEventDesc('');
    }
  };

  // 13. API INTEGRATIONS - EMAILS
  const handleReplyEmail = async (id) => {
    try {
      const host = window.location.hostname || 'localhost';
      const res = await fetch(`http://${host}:8000/api/twin/emails/${id}/reply`, {
        method: 'POST'
      });
      if (res.ok) {
        setEmails(prev => prev.map(em => em.id === id ? { ...em, is_processed: 1.0 } : em));
        alert("Holographic reply auto-draft dispatched successfully.");
      } else {
        throw new Error();
      }
    } catch (e) {
      setEmails(prev => prev.map(em => em.id === id ? { ...em, is_processed: 1.0 } : em));
      alert("Local email buffer processed.");
    }
  };

  // 14. COMMAND PALETTE EVALUATORS
  const handleExecutePalette = (e) => {
    e.preventDefault();
    const cmd = paletteQuery.trim().toLowerCase();
    setPaletteQuery('');
    setShowPalette(false);

    if (cmd === 'lock' || cmd === 'logout') {
      onLock();
    } else if (cmd === 'reboot' || cmd === 'restart') {
      window.location.reload();
    } else if (cmd.startsWith('open ')) {
      const appName = cmd.replace('open ', '').trim();
      const matched = Object.keys(windows).find(k => k.includes(appName));
      if (matched) handleFocusWindow(matched);
    } else if (cmd.startsWith('close ')) {
      const appName = cmd.replace('close ', '').trim();
      const matched = Object.keys(windows).find(k => k.includes(appName));
      if (matched) handleCloseWindow(matched);
    } else if (cmd === 'clear logs' || cmd === 'clear') {
      setLogs(['[SYSTEM] System log buffers cleared by Operator.']);
    } else {
      // Default to opening twin and sending message
      handleFocusWindow('twin');
      setInputText(paletteQuery);
    }
  };

  // 15. DYNAMIC PAGE RENDERERS
  const renderDashboard = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', padding: '15px', height: '100%' }}>
      {/* Control bar */}
      <div className="glass-panel" style={{ padding: '12px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', gap: '10px', flex: 1, maxWidth: '450px' }}>
          <input
            type="text"
            value={idea}
            onChange={e => setIdea(e.target.value)}
            disabled={isRunning}
            placeholder="Input platform startup concept..."
            style={{
              flex: 1, background: '#020306', border: '1px solid rgba(0, 240, 255, 0.25)',
              borderRadius: '6px', padding: '6px 12px', color: '#fff', fontSize: '11px', outline: 'none'
            }}
          />
          <button
            onClick={handleLaunchWorkflow}
            disabled={isRunning || !idea.trim()}
            className="btn-primary"
            style={{ padding: '6px 16px', fontSize: '11px', borderRadius: '6px' }}
          >
            {isRunning ? 'Orchestrating...' : 'Initialize'}
            {isRunning ? <RefreshCw size={12} className="animate-spin" /> : <Play size={11} />}
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            fontSize: '9px', background: wsConnected ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)',
            padding: '3px 8px', borderRadius: '4px', color: wsConnected ? '#10b981' : '#ef4444',
            border: `1px solid ${wsConnected ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`
          }}>
            {wsConnected ? 'WSS SECURE' : 'LOCAL SIMULATOR'}
          </span>
        </div>
      </div>

      {/* Grid splitter */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '15px', flex: 1, overflow: 'hidden' }}>
        {/* Left: Interactive pipeline SVG */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', padding: '12px' }}>
          <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.5px' }}>AUTONOMOUS PIPELINE PIPES</span>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 500 220" style={{ width: '100%', maxHeight: '180px', overflow: 'visible' }}>
              <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              {/* Lines */}
              <g fill="none" strokeWidth="1.5">
                {Object.keys(agentStates).map((k, i, arr) => {
                  if (i === arr.length - 1) return null;
                  const fromX = 40 + i * 70;
                  const toX = 40 + (i + 1) * 70;
                  const state = agentStates[k];
                  const isCur = state.status === 'thinking';
                  return (
                    <path
                      key={i}
                      d={`M ${fromX} 110 C ${(fromX+toX)/2} 70, ${(fromX+toX)/2} 150, ${toX} 110`}
                      className={isCur ? 'flow-line' : ''}
                      stroke={isCur ? 'var(--color-primary)' : 'rgba(255,255,255,0.06)'}
                    />
                  );
                })}
              </g>
              {/* Nodes */}
              {Object.entries(agentStates).map(([key, st], i) => {
                const posX = 40 + i * 70;
                const isCurrent = st.status === 'thinking';
                const isDone = st.status === 'done';
                let circleColor = 'rgba(255,255,255,0.05)';
                let borderStroke = 'rgba(255,255,255,0.1)';
                if (isCurrent) {
                  circleColor = 'rgba(0, 240, 255, 0.1)';
                  borderStroke = 'var(--color-primary)';
                } else if (isDone) {
                  circleColor = 'rgba(16, 185, 129, 0.1)';
                  borderStroke = '#10b981';
                }
                return (
                  <g key={key} transform={`translate(${posX}, 110)`}>
                    <circle r="16" fill={circleColor} stroke={borderStroke} strokeWidth={isCurrent ? 2 : 1} />
                    <text textAnchor="middle" y="4" fontSize="10">{st.avatar}</text>
                    <text textAnchor="middle" y="-22" fill={isCurrent ? '#fff' : 'var(--text-secondary)'} fontSize="8" fontWeight={isCurrent ? 800 : 500}>{st.name}</text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right: Terminal Logs */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', background: '#020203', overflow: 'hidden' }}>
          <div style={{ padding: '8px 12px', background: '#06070a', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <TermIcon size={12} style={{ color: 'var(--color-primary)' }} />
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)' }}>Workspace Logs</span>
          </div>
          <div style={{ flex: 1, padding: '10px', overflowY: 'auto', fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#e4e4e7', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {logs.map((log, idx) => (
              <div key={idx} style={{ wordBreak: 'break-all' }}>
                <span style={{ color: 'rgba(0,240,255,0.5)' }}>&gt;</span> {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderChat = () => (
    <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', height: '100%', overflow: 'hidden' }}>
      {/* 3D WebGL Avatar left panel */}
      <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', background: 'rgba(5,7,12,0.4)', position: 'relative' }}>
        <div style={{ flex: 1 }}>
          <AvatarScene status={twinAvatarState} />
        </div>
        <div style={{ padding: '15px', borderTop: '1px solid rgba(255,255,255,0.05)', background: '#05060a' }}>
          <h5 style={{ fontSize: '11px', fontWeight: 700, color: '#fff' }}>{twinConfig.name}</h5>
          <p style={{ fontSize: '9px', color: 'var(--text-secondary)', marginTop: '4px' }}>Status: <span style={{ color: twinAvatarState === 'thinking' ? 'var(--color-secondary)' : (twinAvatarState === 'speaking' ? 'var(--color-success)' : 'var(--color-primary)') }}>{twinAvatarState.toUpperCase()}</span></p>
          <p style={{ fontSize: '8px', color: 'var(--text-muted)', marginTop: '4px', fontStyle: 'italic' }}>Mood: {twinConfig.emotional_state}</p>
        </div>
      </div>

      {/* Chat workspace */}
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ flex: 1, padding: '15px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {chatMessages.map((msg, idx) => (
            <div key={idx} style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start'
            }}>
              <div className="glass-panel" style={{
                padding: '10px 14px',
                maxWidth: '85%',
                fontSize: '11.5px',
                borderRadius: '8px',
                background: msg.role === 'user' ? 'rgba(0,240,255,0.08)' : 'rgba(255,255,255,0.02)',
                border: msg.role === 'user' ? '1px solid rgba(0,240,255,0.25)' : '1px solid rgba(255,255,255,0.05)'
              }}>
                <span style={{ fontSize: '9px', fontWeight: 800, color: msg.role === 'user' ? 'var(--color-primary)' : 'var(--color-secondary)', display: 'block', marginBottom: '4px' }}>
                  {msg.role === 'user' ? 'OPERATOR' : twinConfig.name.toUpperCase()}
                </span>
                <p style={{ color: '#e4e4e7', lineHeight: 1.4, margin: 0 }}>{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSendMessage} style={{ padding: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', background: '#020204', display: 'flex', gap: '8px' }}>
          <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            placeholder="Direct cognitive synapse instruction..."
            style={{
              flex: 1, background: '#06070a', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '6px', padding: '10px 14px', color: '#fff', fontSize: '11px', outline: 'none'
            }}
          />
          <button type="submit" className="btn-primary" style={{ padding: '10px' }}>
            <Send size={12} />
          </button>
        </form>
      </div>
    </div>
  );

  const renderMemory = () => (
    <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', height: '100%', overflow: 'hidden' }}>
      {/* Parameters left panel */}
      <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)', padding: '15px', background: 'rgba(5,7,12,0.4)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700, display: 'block', marginBottom: '8px' }}>DECAY COEFFICIENT</label>
          <input
            type="range"
            min="0.01"
            max="0.25"
            step="0.01"
            value={decayFactor}
            onChange={e => setDecayFactor(parseFloat(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--color-primary)' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: 'var(--text-secondary)', marginTop: '4px' }}>
            <span>Slow</span>
            <span style={{ color: 'var(--color-primary)' }}>{decayFactor}/t</span>
            <span>Fast</span>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '10px', fontSize: '9.5px', color: 'var(--text-secondary)' }}>
          <h6 style={{ fontWeight: 700, color: '#fff', marginBottom: '6px' }}>RETRIEVAL SCORING</h6>
          <p>Score calculates relevance weight: <code>S = I * e^(-λ * t)</code></p>
        </div>
      </div>

      {/* Memory workspace */}
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        <form onSubmit={handleAddMemory} style={{ padding: '15px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexWrap: 'wrap', gap: '10px', background: '#020204' }}>
          <input
            type="text"
            placeholder="Inject semantic memory statement..."
            value={newMemory}
            onChange={e => setNewMemory(e.target.value)}
            style={{
              flex: 1, minWidth: '220px', background: '#06070a', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '6px', padding: '6px 12px', color: '#fff', fontSize: '11px', outline: 'none'
            }}
          />
          <select
            value={newMemoryType}
            onChange={e => setNewMemoryType(e.target.value)}
            style={{ background: '#06070a', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', fontSize: '11px', padding: '6px', borderRadius: '6px' }}
          >
            <option value="semantic">Semantic</option>
            <option value="episodic">Episodic</option>
            <option value="working">Working</option>
            <option value="reflection">Reflection</option>
          </select>
          <input
            type="number"
            min="1"
            max="10"
            value={newMemoryImportance}
            onChange={e => setNewMemoryImportance(e.target.value)}
            style={{ width: '50px', background: '#06070a', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', fontSize: '11px', padding: '6px', borderRadius: '6px', textAlign: 'center' }}
          />
          <button type="submit" className="btn-primary" style={{ padding: '6px 14px', fontSize: '11px' }}>
            Inject
          </button>
        </form>

        {/* List */}
        <div style={{ flex: 1, padding: '15px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {memories.map((mem) => {
            const importanceColor = mem.importance >= 8 ? '#ef4444' : (mem.importance >= 5 ? 'var(--color-primary)' : 'var(--text-muted)');
            return (
              <div key={mem.id} className="glass-panel" style={{ padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '15px', borderLeft: `3px solid ${importanceColor}` }}>
                <div>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '8px', textTransform: 'uppercase', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'var(--font-mono)' }}>
                      {mem.type}
                    </span>
                    <span style={{ fontSize: '8px', color: 'var(--text-muted)' }}>
                      {mem.created_at ? new Date(mem.created_at).toLocaleString() : 'Just now'}
                    </span>
                  </div>
                  <p style={{ fontSize: '11px', color: '#e4e4e7' }}>{mem.content}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '10px', fontWeight: 700, color: importanceColor, fontFamily: 'var(--font-mono)' }}>
                    W:{mem.importance}/10
                  </span>
                  <button
                    onClick={() => handleDeleteMemory(mem.id)}
                    style={{ background: 'transparent', border: 'none', color: 'rgba(239,68,68,0.6)', cursor: 'pointer', fontSize: '11px' }}
                    onMouseOver={e => e.target.style.color = '#ef4444'}
                    onMouseOut={e => e.target.style.color = 'rgba(239,68,68,0.6)'}
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderVoice = () => (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '20px', textAlign: 'center' }}>
      <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(0, 240, 255, 0.05)', border: '1px solid var(--color-primary)', display: 'flex', alignItems: 'center', justify: 'center', boxShadow: '0 0 25px rgba(0, 240, 255, 0.2)' }} className="animate-pulse">
        <Mic size={32} style={{ color: 'var(--color-primary)' }} />
      </div>
      <div>
        <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '6px' }}>VOICE COGNITIVE COUPLER</h4>
        <p style={{ fontSize: '11px', color: 'var(--text-secondary)', maxWidth: '300px' }}>Wake Word configured to: <code>"Aether"</code>. Speak directly or click mic to interrupt simulation streams.</p>
      </div>

      {/* SVG Voice Waveform */}
      <svg width="220" height="40" viewBox="0 0 220 40" style={{ overflow: 'visible' }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((bar) => {
          // React key frames simulate wave fluctuations
          const delay = bar * 0.1;
          return (
            <rect
              key={bar}
              x={20 + bar * 16}
              y="10"
              width="6"
              height="20"
              rx="3"
              fill="var(--color-primary)"
              style={{
                transformOrigin: 'center',
                animation: `floatOrb 1.2s ease-in-out infinite alternate`,
                animationDelay: `${delay}s`
              }}
            />
          );
        })}
      </svg>
    </div>
  );

  const renderKnowledge = () => (
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', height: '100%', overflow: 'hidden' }}>
      {/* File Ingestion List */}
      <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)', padding: '15px', background: 'rgba(5,7,12,0.4)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <h5 style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Ingested Documents</h5>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, overflowY: 'auto' }}>
          {uploadedFiles.map((file, i) => (
            <div key={i} className="glass-panel" style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '10px', color: '#fff', fontWeight: 600 }}>{file.name}</p>
                <span style={{ fontSize: '8px', color: 'var(--text-muted)' }}>{file.size} | {file.type}</span>
              </div>
            </div>
          ))}
        </div>
        <button className="btn-secondary" style={{ width: '100%', fontSize: '10px', padding: '8px' }} onClick={() => {
          const name = prompt("Enter file name to ingest:");
          if (name) setUploadedFiles(prev => [...prev, { name, size: '42 KB', type: 'TXT' }]);
        }}>
          Ingest New Document +
        </button>
      </div>

      {/* RAG interactive Graph Node Map */}
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', padding: '15px', gap: '15px' }}>
        <div className="glass-panel" style={{ display: 'flex', padding: '8px 12px' }}>
          <input
            type="text"
            placeholder="Search RAG memory segments / semantic nodes..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              flex: 1, background: 'transparent', border: 'none', color: '#fff', fontSize: '11px', outline: 'none'
            }}
          />
          <Search size={13} style={{ color: 'var(--color-primary)' }} />
        </div>

        {/* 2D SVG Graph Node visualizer */}
        <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '10px' }}>
          <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '10px' }}>ACTIVE COGNITIVE VECTOR KNOWLEDGE GRAPH</span>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <svg viewBox="0 0 350 180" style={{ width: '90%', height: '90%' }}>
              {/* Lines */}
              <g stroke="rgba(0, 240, 255, 0.15)" strokeWidth="1">
                <line x1="175" y1="90" x2="80" y2="40" />
                <line x1="175" y1="90" x2="270" y2="40" />
                <line x1="175" y1="90" x2="80" y2="140" />
                <line x1="175" y1="90" x2="270" y2="140" />
              </g>
              {/* Central node */}
              <g transform="translate(175, 90)" onClick={() => setActiveRagNode('twin')} style={{ cursor: 'pointer' }}>
                <circle r="18" fill="rgba(236,72,153,0.15)" stroke="var(--color-secondary)" strokeWidth="1.5" />
                <text textAnchor="middle" y="3" fontSize="8" fill="#fff">Aether</text>
              </g>
              {/* Outer nodes */}
              <g transform="translate(80, 40)" onClick={() => setActiveRagNode('prd')} style={{ cursor: 'pointer' }}>
                <circle r="14" fill="rgba(0, 240, 255, 0.08)" stroke="var(--color-primary)" strokeWidth="1" />
                <text textAnchor="middle" y="2" fontSize="7" fill="#fff">PRD</text>
              </g>
              <g transform="translate(270, 40)" onClick={() => setActiveRagNode('schemas')} style={{ cursor: 'pointer' }}>
                <circle r="14" fill="rgba(0, 240, 255, 0.08)" stroke="var(--color-primary)" strokeWidth="1" />
                <text textAnchor="middle" y="2" fontSize="7" fill="#fff">SQL</text>
              </g>
              <g transform="translate(80, 140)" onClick={() => setActiveRagNode('routing')} style={{ cursor: 'pointer' }}>
                <circle r="14" fill="rgba(0, 240, 255, 0.08)" stroke="var(--color-primary)" strokeWidth="1" />
                <text textAnchor="middle" y="2" fontSize="7" fill="#fff">Route</text>
              </g>
              <g transform="translate(270, 140)" onClick={() => setActiveRagNode('docker')} style={{ cursor: 'pointer' }}>
                <circle r="14" fill="rgba(0, 240, 255, 0.08)" stroke="var(--color-primary)" strokeWidth="1" />
                <text textAnchor="middle" y="2" fontSize="7" fill="#fff">DevOps</text>
              </g>
            </svg>
          </div>
          {/* Node detail display */}
          <div style={{ height: '70px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px', fontSize: '10px', color: 'var(--text-secondary)' }}>
            {activeRagNode === 'twin' && <p><strong>Twin Central synapse</strong>: Primary intelligence mapping operator preferences and configuration profiles.</p>}
            {activeRagNode === 'prd' && <p><strong>PRD specifications</strong>: Target features representing autonomous applications, including RBAC, telemetry socket protocols, and glass interfaces.</p>}
            {activeRagNode === 'schemas' && <p><strong>SQL database schema</strong>: SQLite and PostgreSQL fallbacks representing Users, Memories, Tasks, and SystemLogs.</p>}
            {activeRagNode === 'routing' && <p><strong>FastAPI Routing controllers</strong>: Syncing JSON requests, memory deletions, and WebSocket echo handlers.</p>}
            {activeRagNode === 'docker' && <p><strong>DevOps configurations</strong>: Multi-stage Docker files configured for port 8000 REST bindings and frontend client packages.</p>}
            {!activeRagNode && <p style={{ color: 'var(--text-muted)' }}>Click any knowledge vector graph node to fetch semantic content.</p>}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCoding = () => (
    <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', height: '100%', overflow: 'hidden' }}>
      {/* File Tree navigator */}
      <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)', padding: '12px', background: 'rgba(5,7,12,0.4)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>Workspace Files</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
          {['main.py', 'models.py', 'database.py', 'App.jsx', 'index.css'].map(f => (
            <div
              key={f}
              onClick={() => {
                setActiveFile(f);
                if (f === 'main.py') setCodeContent(`# API Router\nimport os\nfrom fastapi import FastAPI\n\napp = FastAPI()\n`);
                else if (f === 'models.py') setCodeContent(`# SQLAlchemy models\nimport sqlalchemy as sa\n`);
                else if (f === 'database.py') setCodeContent(`# DB connection\nfrom sqlalchemy import create_engine\n`);
                else if (f === 'App.jsx') setCodeContent(`// Main React view\nimport React from 'react';\n`);
                else setCodeContent(`/* Custom UI styles */\n:root {\n  --color-primary: #00f0ff;\n}\n`);
              }}
              style={{ padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', background: activeFile === f ? 'rgba(0, 240, 255, 0.08)' : 'transparent', color: activeFile === f ? 'var(--color-primary)' : 'inherit' }}
            >
              📄 {f}
            </div>
          ))}
        </div>
      </div>

      {/* Editor & output */}
      <div style={{ display: 'grid', gridTemplateRows: '1fr 120px', overflow: 'hidden' }}>
        <div style={{ display: 'flex', flexDirection: 'column', background: '#020203', position: 'relative' }}>
          <div style={{ padding: '6px 12px', background: '#06070a', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>workspace://{activeFile}</span>
            <button
              onClick={() => {
                setIsCompilingCode(true);
                setLogs(prev => [...prev, `[CODING] Initiating local compilation for file: ${activeFile}...`]);
                setTimeout(() => {
                  setIsCompilingCode(false);
                  setLogs(prev => [...prev, `[CODING] Code compilation succeeded. 0 lint errors found.`]);
                }, 1200);
              }}
              className="os-btn"
              disabled={isCompilingCode}
            >
              {isCompilingCode ? 'Compiling...' : 'Run Compiler'}
            </button>
          </div>
          <textarea
            value={codeContent}
            onChange={e => setCodeContent(e.target.value)}
            style={{
              flex: 1, background: 'transparent', border: 'none', padding: '15px',
              fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#e4e4e7', outline: 'none', resize: 'none'
            }}
          />
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: '#000', padding: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>IDE COMPILER OUTPUT</span>
          <div style={{ flex: 1, overflowY: 'auto', fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--color-primary)' }}>
            {isCompilingCode ? (
              <span className="animate-pulse">&gt; Compiling source nodes. Validating structures...</span>
            ) : (
              <span>&gt; Compilation successful. All pipelines ready.</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCalendar = () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', height: '100%', overflow: 'hidden' }}>
      {/* Agenda list */}
      <div style={{ padding: '15px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>Scheduled Synapses</span>
        {calendarEvents.map((evt) => (
          <div key={evt.id} className="glass-panel" style={{ padding: '10px 12px', borderLeft: `3px solid ${evt.is_conflict ? '#ef4444' : '#10b981'}` }}>
            <h5 style={{ fontSize: '11px', fontWeight: 700, color: '#fff' }}>{evt.title}</h5>
            <p style={{ fontSize: '9px', color: 'var(--text-secondary)', marginTop: '4px' }}>{evt.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '8px', color: 'var(--text-muted)', marginTop: '6px' }}>
              <span>Attendees: {evt.attendees}</span>
              {evt.is_conflict > 0 && <span style={{ color: '#ef4444', fontWeight: 700 }}>CONFLICT ALERT</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Scheduler controller */}
      <form onSubmit={handleAddEvent} style={{ borderLeft: '1px solid rgba(255,255,255,0.05)', padding: '15px', background: 'rgba(5,7,12,0.4)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>SCHEDULE NEW EVENT</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label style={{ fontSize: '8px', color: 'var(--text-muted)' }}>Title</label>
          <input
            type="text"
            value={newEventTitle}
            onChange={e => setNewEventTitle(e.target.value)}
            style={{ background: '#020306', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '4px', padding: '6px', color: '#fff', fontSize: '10px', outline: 'none' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <label style={{ fontSize: '8px', color: 'var(--text-muted)' }}>Description</label>
          <textarea
            value={newEventDesc}
            onChange={e => setNewEventDesc(e.target.value)}
            style={{ background: '#020306', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '4px', padding: '6px', color: '#fff', fontSize: '10px', outline: 'none', height: '60px', resize: 'none' }}
          />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%', fontSize: '10px', padding: '8px', justifyContent: 'center' }}>
          Schedule Event
        </button>
      </form>
    </div>
  );

  const renderEmail = () => (
    <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', height: '100%', overflow: 'hidden' }}>
      {/* Inbox List */}
      <div style={{ borderRight: '1px solid rgba(255,255,255,0.05)', padding: '12px', background: 'rgba(5,7,12,0.4)', display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'auto' }}>
        <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>Synapse Inbox</span>
        {emails.map((mail) => (
          <div
            key={mail.id}
            onClick={() => setSelectedEmail(mail)}
            className="glass-panel"
            style={{
              padding: '8px 10px', cursor: 'pointer',
              background: selectedEmail?.id === mail.id ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
              borderColor: selectedEmail?.id === mail.id ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)'
            }}
          >
            <h6 style={{ fontSize: '9.5px', color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{mail.sender}</h6>
            <p style={{ fontSize: '8px', color: 'var(--text-secondary)', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{mail.subject}</p>
            <span style={{ fontSize: '7px', color: mail.priority === 'urgent' ? '#ef4444' : 'var(--text-muted)' }}>{mail.priority.toUpperCase()}</span>
          </div>
        ))}
      </div>

      {/* Reader Panel */}
      <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        {selectedEmail ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', flex: 1, overflowY: 'auto' }}>
            <div>
              <h4 style={{ fontSize: '13px', color: '#fff' }}>{selectedEmail.subject}</h4>
              <p style={{ fontSize: '9.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>From: <code>{selectedEmail.sender}</code></p>
            </div>
            <div className="glass-panel" style={{ padding: '12px', fontSize: '10.5px', color: '#e4e4e7', lineHeight: 1.4 }}>
              {selectedEmail.body}
            </div>
            {selectedEmail.auto_reply_draft && (
              <div className="glass-panel" style={{ padding: '12px', borderLeft: '3px solid var(--color-secondary)' }}>
                <span style={{ fontSize: '8px', color: 'var(--color-secondary)', fontWeight: 700 }}>AI DRAFT REPLY PROPOSAL</span>
                <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '4px' }}>{selectedEmail.auto_reply_draft}</p>
                {selectedEmail.is_processed === 0.0 && (
                  <button
                    onClick={() => handleReplyEmail(selectedEmail.id)}
                    className="btn-primary"
                    style={{ fontSize: '9px', padding: '4px 10px', marginTop: '8px', borderRadius: '4px' }}
                  >
                    Approve and Send Draft
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)', fontSize: '11px' }}>
            Select an incoming email notification to inspect.
          </div>
        )}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '15px', height: '100%', overflowY: 'auto' }}>
      {/* Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        <div className="glass-panel" style={{ padding: '10px 14px' }}>
          <span style={{ fontSize: '8px', color: 'var(--text-muted)' }}>TOKEN RATE SUMMARY</span>
          <h4 style={{ fontSize: '16px', color: 'var(--color-primary)' }}>12.4M Tokens</h4>
        </div>
        <div className="glass-panel" style={{ padding: '10px 14px' }}>
          <span style={{ fontSize: '8px', color: 'var(--text-muted)' }}>AVG LATENCY RATE</span>
          <h4 style={{ fontSize: '16px', color: 'var(--color-secondary)' }}>14.2 ms</h4>
        </div>
        <div className="glass-panel" style={{ padding: '10px 14px' }}>
          <span style={{ fontSize: '8px', color: 'var(--text-muted)' }}>CACHE HIT RATE</span>
          <h4 style={{ fontSize: '16px', color: 'var(--color-success)' }}>98.4%</h4>
        </div>
      </div>

      {/* SVG Line Graph */}
      <div className="glass-panel" style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <span style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>Telemetry Requests Rate (Last 24 Hours)</span>
        <svg viewBox="0 0 400 100" style={{ width: '100%', maxHeight: '100px', overflow: 'visible' }}>
          <path d="M 0 80 Q 60 20 120 60 T 240 10 T 360 50 L 400 50" fill="none" stroke="var(--color-primary)" strokeWidth="2" className="flow-line" />
          <line x1="0" y1="80" x2="400" y2="80" stroke="rgba(255,255,255,0.05)" />
        </svg>
      </div>
    </div>
  );

  const renderSettings = () => (
    <form onSubmit={async (e) => {
      e.preventDefault();
      try {
        const host = window.location.hostname || 'localhost';
        const res = await fetch(`http://${host}:8000/api/twin/config`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(twinConfig)
        });
        if (res.ok) alert("Digital twin settings profile synced on database.");
      } catch (err) {
        alert("Settings stored on local config buffer.");
      }
    }} style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '12px', height: '100%', overflowY: 'auto' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>TWIN SYNAPSE IDENTIFIER</label>
        <input
          type="text"
          value={twinConfig.name}
          onChange={e => setTwinConfig({ ...twinConfig, name: e.target.value })}
          style={{ background: '#020306', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '8px 12px', color: '#fff', fontSize: '11px', outline: 'none' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>COGNITIVE PERSONALITY SCHEMATIC</label>
        <textarea
          value={twinConfig.personality_profile}
          onChange={e => setTwinConfig({ ...twinConfig, personality_profile: e.target.value })}
          style={{ background: '#020306', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '8px 12px', color: '#fff', fontSize: '11px', outline: 'none', height: '50px', resize: 'none' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>SYSTEM INSTRUCTION SETS</label>
        <textarea
          value={twinConfig.custom_instructions}
          onChange={e => setTwinConfig({ ...twinConfig, custom_instructions: e.target.value })}
          style={{ background: '#020306', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '8px 12px', color: '#fff', fontSize: '11px', outline: 'none', height: '50px', resize: 'none' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <label style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>COGNITIVE EMOTIONAL SYNERGY</label>
        <input
          type="text"
          value={twinConfig.emotional_state}
          onChange={e => setTwinConfig({ ...twinConfig, emotional_state: e.target.value })}
          style={{ background: '#020306', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '6px', padding: '8px 12px', color: '#fff', fontSize: '11px', outline: 'none' }}
        />
      </div>
      <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px', justifyContent: 'center', fontSize: '11px' }}>
        Save Twin Configuration
      </button>
    </form>
  );

  const renderPricing = () => (
    <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '15px', height: '100%', overflowY: 'auto' }}>
      <h3 style={{ fontSize: '14px', textAlign: 'center', fontWeight: 800 }}>AETHEROS QUANTUM SUBSCRIPTIONS</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        <div className="glass-panel" style={{ padding: '15px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h4 style={{ fontSize: '12px', color: 'var(--color-primary)' }}>OPERATOR SUITE</h4>
          <h2 style={{ fontSize: '24px', color: '#fff' }}>$0 <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>/ mon</span></h2>
          <p style={{ fontSize: '9.5px', color: 'var(--text-secondary)' }}>Full access to local memory timeline, SQLite failover, and basic chat.</p>
          <button className="btn-secondary" style={{ width: '100%', fontSize: '10px', marginTop: 'auto' }}>Active Node</button>
        </div>
        <div className="glass-panel" style={{ padding: '15px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '10px', border: '1px solid var(--color-secondary)' }}>
          <h4 style={{ fontSize: '12px', color: 'var(--color-secondary)' }}>ENTERPRISE SYNERGY</h4>
          <h2 style={{ fontSize: '24px', color: '#fff' }}>$490 <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>/ mon</span></h2>
          <p style={{ fontSize: '9.5px', color: 'var(--text-secondary)' }}>Advanced vector search mapping, PostgreSQL server sync, and custom personality key overrides.</p>
          <button className="btn-primary" style={{ width: '100%', fontSize: '10px', marginTop: 'auto' }}>Request Key</button>
        </div>
      </div>
    </div>
  );

  const renderDocs = () => (
    <div style={{ padding: '15px', fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <h3 style={{ fontSize: '14px', fontWeight: 800, color: '#fff' }}>AETHEROS SYSTEM MANUAL</h3>
      <p>Welcome to AetherOS. This system operates a collaborative agent factory alongside your cognitive digital twin.</p>
      
      <div>
        <h5 style={{ color: 'var(--color-primary)', fontWeight: 700 }}>COMMAND PALETTE OVERRIDES</h5>
        <p>Press <code>Cmd + K</code> to activate palette. Supported direct prompt commands:</p>
        <ul style={{ paddingLeft: '15px', marginTop: '4px' }}>
          <li><code>open &lt;app_name&gt;</code> - Launches application window</li>
          <li><code>close &lt;app_name&gt;</code> - Minimizes/Closes window</li>
          <li><code>clear</code> - Clears active terminal log buffer</li>
          <li><code>lock</code> - Lock shell and return to login</li>
          <li><code>reboot</code> - Soft restart kernel</li>
        </ul>
      </div>

      <div>
        <h5 style={{ color: 'var(--color-primary)', fontWeight: 700 }}>AUTONOMOUS RESILIENCE</h5>
        <p>If PostgreSQL goes offline, the kernel redirects operations into SQLite database buffers, caching settings dynamically.</p>
      </div>
    </div>
  );

  const renderFeatures = () => (
    <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '15px', height: '100%', overflowY: 'auto' }}>
      <h3 style={{ fontSize: '13px', fontWeight: 800, color: '#fff' }}>PIPELINE WORKFLOW CONFIGURATION</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }}>
        {Object.entries(agentStates).map(([k, ag]) => (
          <div key={k} className="glass-panel" style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '16px' }}>{ag.avatar}</span>
            <h5 style={{ fontSize: '10px', color: '#fff' }}>{ag.role}</h5>
            <p style={{ fontSize: '8px', color: 'var(--text-muted)' }}>Confidence: {ag.confidence}%</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderLanding = () => (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px', height: '100%', overflowY: 'auto', textAlign: 'center', justifyContent: 'center' }}>
      <h2 className="text-gradient" style={{ fontSize: '20px', fontWeight: 800 }}>AETHER INTEGRATED PLATFORM</h2>
      <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.5, maxWidth: '350px', margin: '0 auto' }}>
        An autonomous digital twin interface operating 15 modules. Draggable window grids, real-time telemetry socket nodes, and memory compaction sliders.
      </p>
      <button className="btn-primary" style={{ alignSelf: 'center', fontSize: '11px' }} onClick={() => handleCloseWindow('landing')}>
        Enter Operating System
      </button>
    </div>
  );

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', zIndex: 10 }}>
      
      {/* 1. TOP BAR */}
      <header style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '40px',
        background: 'rgba(5, 7, 12, 0.65)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0, 240, 255, 0.15)', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', zIndex: 900
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '1px', color: '#fff' }}>AETHEROS</span>
          <div style={{ display: 'flex', gap: '8px', fontSize: '9px', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><Cpu size={10} style={{ color: 'var(--color-primary)' }} /> CPU: 12%</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}><HardDrive size={10} style={{ color: 'var(--color-secondary)' }} /> RAM: 4.8GB</span>
          </div>
        </div>

        {/* Command Search button */}
        <button
          onClick={() => setShowPalette(true)}
          style={{
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            padding: '4px 12px', borderRadius: '15px', color: 'var(--text-secondary)', fontSize: '9px',
            display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer'
          }}
        >
          <Search size={10} /> Search or Cmd+K
        </button>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center', fontSize: '10px', color: 'var(--text-secondary)' }}>
          <span style={{ fontFamily: 'var(--font-mono)' }}>{sysTime}</span>
          <button
            onClick={onLock}
            style={{
              background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center'
            }}
          >
            <Lock size={12} />
          </button>
        </div>
      </header>

      {/* 2. DRAGGABLE WINDOWS CONTAINER */}
      <div style={{ width: '100%', height: 'calc(100vh - 100px)', paddingTop: '40px', position: 'relative' }}>
        {Object.values(windows).map((win) => {
          const isFocused = focusStack[focusStack.length - 1] === win.id;
          const currentZ = 100 + focusStack.indexOf(win.id);
          
          if (!win.isOpen) return null;

          return (
            <WindowFrame
              key={win.id}
              title={win.title}
              isOpen={win.isOpen}
              isMinimized={win.isMinimized}
              isMaximized={win.isMaximized}
              activeFocus={isFocused}
              onFocus={() => handleFocusWindow(win.id)}
              onClose={() => handleCloseWindow(win.id)}
              onMinimize={() => handleMinimizeWindow(win.id)}
              onMaximize={() => handleMaximizeWindow(win.id)}
              defaultX={win.x}
              defaultY={win.y}
              defaultWidth={win.width}
              defaultHeight={win.height}
              zIndex={currentZ}
            >
              {win.id === 'dashboard' && renderDashboard()}
              {win.id === 'twin' && renderChat()}
              {win.id === 'memory' && renderMemory()}
              {win.id === 'voice' && renderVoice()}
              {win.id === 'knowledge' && renderKnowledge()}
              {win.id === 'coding' && renderCoding()}
              {win.id === 'calendar' && renderCalendar()}
              {win.id === 'email' && renderEmail()}
              {win.id === 'analytics' && renderAnalytics()}
              {win.id === 'settings' && renderSettings()}
              {win.id === 'pricing' && renderPricing()}
              {win.id === 'docs' && renderDocs()}
              {win.id === 'features' && renderFeatures()}
              {win.id === 'landing' && renderLanding()}
            </WindowFrame>
          );
        })}
      </div>

      {/* 3. OS FLOATING DOCK */}
      <div className="os-dock-container">
        {[
          { id: 'dashboard', icon: <Activity size={18} />, label: 'Dashboard' },
          { id: 'twin', icon: <Sparkles size={18} />, label: 'Twin' },
          { id: 'memory', icon: <HardDrive size={18} />, label: 'Memory' },
          { id: 'voice', icon: <Mic size={18} />, label: 'Voice' },
          { id: 'knowledge', icon: <Folder size={18} />, label: 'Knowledge' },
          { id: 'coding', icon: <HardDrive size={18} />, label: 'Editor' },
          { id: 'calendar', icon: <CalIcon size={18} />, label: 'Calendar' },
          { id: 'email', icon: <Mail size={18} />, label: 'Email' },
          { id: 'analytics', icon: <Cpu size={18} />, label: 'Analytics' },
          { id: 'settings', icon: <SetIcon size={18} />, label: 'Settings' },
          { id: 'pricing', icon: <CreditCard size={18} />, label: 'Pricing' },
          { id: 'docs', icon: <BookOpen size={18} />, label: 'Docs' },
          { id: 'features', icon: <Info size={18} />, label: 'Agents' },
          { id: 'landing', icon: <HelpCircle size={18} />, label: 'Guide' }
        ].map((item) => {
          const win = windows[item.id];
          const isOpened = win.isOpen && !win.isMinimized;
          const isFocused = focusStack[focusStack.length - 1] === item.id;
          
          return (
            <div
              key={item.id}
              onClick={() => handleToggleWindow(item.id)}
              className={`os-dock-item ${isFocused ? 'active' : ''}`}
              title={item.label}
            >
              {item.icon}
              {isOpened && <div className="os-dock-dot" />}
            </div>
          );
        })}
      </div>

      {/* 4. COMMAND PALETTE OVERLAY MODAL */}
      <AnimatePresence>
        {showPalette && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPalette(false)}
            style={{
              position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
              background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)',
              zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
          >
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              onClick={e => e.stopPropagation()}
              className="glass-panel"
              style={{
                width: '100%', maxWidth: '500px', padding: '15px',
                border: '1px solid rgba(0, 240, 255, 0.35)',
                boxShadow: '0 0 35px rgba(0, 240, 255, 0.2)'
              }}
            >
              <form onSubmit={handleExecutePalette} style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  autoFocus
                  placeholder="Type commands (e.g. open twin, clear, lock) or query Aether..."
                  value={paletteQuery}
                  onChange={e => setPaletteQuery(e.target.value)}
                  style={{
                    flex: 1, background: '#020204', border: '1px solid rgba(0,240,255,0.2)',
                    borderRadius: '6px', padding: '10px 14px', color: '#fff', fontSize: '11px', outline: 'none'
                  }}
                />
                <button type="submit" className="btn-primary" style={{ fontSize: '11px', padding: '10px 14px' }}>
                  Execute
                </button>
              </form>
              <div style={{ marginTop: '10px', fontSize: '9px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                System Lock command: <code>lock</code> | Reboot command: <code>reboot</code> | Window command: <code>open memory</code>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
