import React, { useState, useEffect } from 'react';
import { Play, Activity, Cpu, Server, Heart, Code2, Database, Shield, Zap, Send, BarChart2 } from 'lucide-react';

export default function Sandbox({ idea = "AI SaaS Platform" }) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'models' | 'api' | 'db'
  const [apiLogs, setApiLogs] = useState([
    { timestamp: '01:52:01', method: 'GET', path: '/api/v1/health', status: 200, latency: '8ms' },
    { timestamp: '01:52:14', method: 'POST', path: '/api/v1/auth/login', status: 200, latency: '24ms' },
    { timestamp: '01:52:35', method: 'GET', path: '/api/v1/projects', status: 200, latency: '12ms' },
    { timestamp: '01:53:02', method: 'POST', path: '/api/v1/agents/task', status: 201, latency: '85ms' }
  ]);
  const [modelPrompt, setModelPrompt] = useState('Analyze user requirements for ' + idea);
  const [modelResponse, setModelResponse] = useState('');
  const [isQueryingModel, setIsQueryingModel] = useState(false);
  const [dbTable, setDbTable] = useState('users');
  const [dbData, setDbData] = useState([]);

  // Generate mock database table rows
  const handleRunQuery = () => {
    if (dbTable === 'users') {
      setDbData([
        { id: 1, email: 'admin@nexus.ai', role: 'admin', created_at: '2026-07-01' },
        { id: 2, email: 'developer@nexus.ai', role: 'user', created_at: '2026-07-02' }
      ]);
    } else if (dbTable === 'projects') {
      setDbData([
        { id: 101, name: idea, status: 'active', build: 'v1.0.0-sandbox' }
      ]);
    } else {
      setDbData([
        { id: 501, agent: 'Product Manager', status: 'idle', logs: 42 },
        { id: 502, agent: 'Backend Engineer', status: 'idle', logs: 128 }
      ]);
    }
  };

  useEffect(() => {
    handleRunQuery();
  }, [dbTable]);

  // Send a custom API call
  const handleSendApiRequest = () => {
    const time = new Date().toTimeString().split(' ')[0];
    const methods = ['GET', 'POST', 'PUT', 'DELETE'];
    const paths = ['/api/v1/users/me', '/api/v1/analytics/usage', '/api/v1/agents/telemetry', '/api/v1/database/sync'];
    const statuses = [200, 200, 201, 200];
    
    const randomIdx = Math.floor(Math.random() * paths.length);
    const newLog = {
      timestamp: time,
      method: methods[Math.floor(Math.random() * methods.length)],
      path: paths[randomIdx],
      status: statuses[randomIdx],
      latency: `${Math.floor(Math.random() * 45) + 5}ms`
    };

    setApiLogs(prev => [newLog, ...prev.slice(0, 7)]);
  };

  // Run mock AI model query
  const handleQueryModel = async () => {
    if (!modelPrompt.trim()) return;
    setIsQueryingModel(true);
    setModelResponse('Generating prediction payload...');
    await new Promise(r => setTimeout(r, 1200));
    
    const responses = [
      `{\n  "status": "success",\n  "model": "nexus-core-llm-v1",\n  "prompt_tokens": 128,\n  "completion_tokens": 256,\n  "data": {\n    "recommendation": "Integrate auto-scaling models for ${idea} backend queues.",\n    "risk_level": "LOW",\n    "next_agent": "System Architect"\n  }\n}`,
      `{\n  "status": "success",\n  "model": "nexus-core-llm-v1",\n  "prompt_tokens": 92,\n  "completion_tokens": 184,\n  "data": {\n    "analysis": "Identified 4 core API endpoint dependencies for the ${idea} dashboard structure.",\n    "framework": "FastAPI / SQLAlchemy"\n  }\n}`
    ];

    setModelResponse(responses[Math.floor(Math.random() * responses.length)]);
    setIsQueryingModel(false);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'grid',
      gridTemplateColumns: '240px 1fr',
      background: 'var(--bg-primary)',
      color: '#fff',
      fontFamily: 'var(--font-sans)',
      overflow: 'hidden',
      position: 'relative',
      zIndex: 10
    }}>
      {/* Sidebar Navigation */}
      <aside style={{
        background: '#040408',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px',
        gap: '24px'
      }}>
        {/* Logo */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px' }}>🚀</span>
            <h2 className="text-gradient" style={{ fontSize: '16px', fontWeight: 800 }}>NEXUS SANDBOX</h2>
          </div>
          <p style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>DEPLOYED DEVS SUITE</p>
        </div>

        {/* Tab List */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          <button 
            id="tab-overview-btn"
            onClick={() => setActiveTab('overview')} 
            style={{
              display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px',
              borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '12px',
              background: activeTab === 'overview' ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
              color: activeTab === 'overview' ? 'var(--color-primary)' : 'var(--text-secondary)',
              textAlign: 'left', fontWeight: activeTab === 'overview' ? 700 : 500
            }}
          >
            <BarChart2 size={15} /> Dashboard Overview
          </button>
          <button 
            id="tab-models-btn"
            onClick={() => setActiveTab('models')} 
            style={{
              display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px',
              borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '12px',
              background: activeTab === 'models' ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
              color: activeTab === 'models' ? 'var(--color-primary)' : 'var(--text-secondary)',
              textAlign: 'left', fontWeight: activeTab === 'models' ? 700 : 500
            }}
          >
            <Cpu size={15} /> AI Core Models
          </button>
          <button 
            id="tab-api-btn"
            onClick={() => setActiveTab('api')} 
            style={{
              display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px',
              borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '12px',
              background: activeTab === 'api' ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
              color: activeTab === 'api' ? 'var(--color-primary)' : 'var(--text-secondary)',
              textAlign: 'left', fontWeight: activeTab === 'api' ? 700 : 500
            }}
          >
            <Activity size={15} /> Live API Logs
          </button>
          <button 
            id="tab-db-btn"
            onClick={() => setActiveTab('db')} 
            style={{
              display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px',
              borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '12px',
              background: activeTab === 'db' ? 'rgba(0, 240, 255, 0.08)' : 'transparent',
              color: activeTab === 'db' ? 'var(--color-primary)' : 'var(--text-secondary)',
              textAlign: 'left', fontWeight: activeTab === 'db' ? 700 : 500
            }}
          >
            <Database size={15} /> database Tables
          </button>
        </nav>

        {/* Back control */}
        <button 
          id="sandbox-back-btn"
          onClick={() => window.location.hash = '#/dashboard'}
          style={{
            background: 'transparent', border: '1px solid rgba(255,255,255,0.08)',
            padding: '8px 12px', borderRadius: '6px', color: '#fff', fontSize: '11px',
            cursor: 'pointer', fontWeight: 600, textAlign: 'center'
          }}
        >
          ← Return to Cockpit
        </button>
      </aside>

      {/* Main Workspace Frame */}
      <main style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        overflowY: 'auto'
      }}>
        {/* Header telemetry */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: 800 }}>{idea}</h1>
            <p style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Sandbox Target ID: <strong style={{ color: 'var(--color-primary)' }}>NEXUS-DEPLOY-STAGING-LIVE</strong>
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <span style={{
              fontSize: '10px', background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '10px',
              padding: '4px 12px', color: '#10b981', fontWeight: 700,
              display: 'flex', alignItems: 'center', gap: '6px'
            }}>
              <span className="heartbeat" style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
              STAGING LIVE
            </span>
          </div>
        </div>

        {/* Dynamic Tab Renderer */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Metric Panel */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
              <div className="glass-panel" style={{ padding: '16px', borderLeft: '3px solid var(--color-primary)' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: 700 }}>DAILY TOTAL REQUESTS</span>
                <h3 style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px', color: 'var(--color-primary)' }}>142,840</h3>
              </div>
              <div className="glass-panel" style={{ padding: '16px', borderLeft: '3px solid var(--color-secondary)' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: 700 }}>AI TOKENS INGESTED</span>
                <h3 style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px', color: 'var(--color-secondary)' }}>12.4M</h3>
              </div>
              <div className="glass-panel" style={{ padding: '16px', borderLeft: '3px solid var(--color-success)' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: 700 }}>API SUCCESS RATE</span>
                <h3 style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px', color: 'var(--color-success)' }}>99.98%</h3>
              </div>
              <div className="glass-panel" style={{ padding: '16px', borderLeft: '3px solid var(--color-accent)' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: 700 }}>SYSTEM LATENCY</span>
                <h3 style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px', color: 'var(--color-accent)' }}>14.5 ms</h3>
              </div>
            </div>

            {/* Custom SVG Line Chart */}
            <div className="glass-panel" style={{ padding: '20px', height: '220px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h4 style={{ fontSize: '12px', fontWeight: 700 }}>Telemetry Requests Rate (Last 24 Hours)</h4>
              <div style={{ flex: 1, position: 'relative' }}>
                <svg viewBox="0 0 500 120" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.2"/>
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="500" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="0" y1="60" x2="500" y2="60" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  
                  {/* Chart Path */}
                  <path 
                    d="M 0 100 Q 80 40 160 80 T 320 20 T 480 60 L 500 60 L 500 120 L 0 120 Z" 
                    fill="url(#chartGrad)" 
                  />
                  <path 
                    d="M 0 100 Q 80 40 160 80 T 320 20 T 480 60 L 500 60" 
                    fill="none" 
                    stroke="var(--color-primary)" 
                    strokeWidth="2.5" 
                    className="flow-line" 
                  />
                </svg>
              </div>
            </div>

            {/* Bottom logs */}
            <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h4 style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-secondary)' }}>SANDBOX SYSTEM LOGS</h4>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.5)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div>[SYSTEM] Container clusters verified. 0 defects reported.</div>
                <div>[DB] PostgreSQL sync connection established.</div>
                <div>[WS] WebSocket server listening on port 8000/telemetry.</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'models' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 700 }}>AI Endpoint Playground</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>MODEL TYPE</label>
                <select style={{ background: '#020204', border: '1px solid rgba(255,255,255,0.1)', padding: '8px', color: '#fff', borderRadius: '4px' }}>
                  <option>nexus-core-llm-v1 (LLaMA-3-based)</option>
                  <option>nexus-embed-v2 (text-embedding-gecko)</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>PROMPT QUERY</label>
                <textarea 
                  value={modelPrompt}
                  onChange={(e) => setModelPrompt(e.target.value)}
                  style={{ background: '#020204', border: '1px solid rgba(255,255,255,0.1)', padding: '10px', color: '#fff', borderRadius: '4px', height: '80px', outline: 'none' }}
                />
              </div>
              <button 
                id="model-query-btn"
                className="btn-primary" 
                onClick={handleQueryModel}
                disabled={isQueryingModel}
                style={{ width: 'fit-content' }}
              >
                {isQueryingModel ? 'Executing...' : 'Execute Model Call'} <Send size={12} />
              </button>
            </div>

            <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', background: '#020204' }}>
              <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: 700 }}>OUTPUT RESPONSE PAYLOAD</span>
              <div style={{
                flex: 1, fontFamily: 'var(--font-mono)', fontSize: '11px', padding: '12px',
                background: '#08080f', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '4px',
                color: 'var(--color-primary)', whiteSpace: 'pre-wrap', overflowY: 'auto'
              }}>
                {modelResponse || 'Awaiting response. Click Execute Model Call to query client interface.'}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 700 }}>Incoming API Requests (Sandbox Router)</h3>
              <button 
                id="send-api-test-btn"
                className="btn-primary" 
                onClick={handleSendApiRequest}
                style={{ padding: '6px 12px', fontSize: '11px' }}
              >
                Send Test API Request
              </button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '8px' }}>Timestamp</th>
                  <th style={{ padding: '8px' }}>Method</th>
                  <th style={{ padding: '8px' }}>Endpoint</th>
                  <th style={{ padding: '8px' }}>Status</th>
                  <th style={{ padding: '8px' }}>Latency</th>
                </tr>
              </thead>
              <tbody>
                {apiLogs.map((log, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', background: idx === 0 ? 'rgba(0, 240, 255, 0.02)' : 'transparent' }}>
                    <td style={{ padding: '8px', color: 'var(--text-muted)' }}>{log.timestamp}</td>
                    <td style={{ padding: '8px', fontWeight: 700 }}>{log.method}</td>
                    <td style={{ padding: '8px', fontFamily: 'var(--font-mono)' }}>{log.path}</td>
                    <td style={{ padding: '8px', color: log.status >= 200 && log.status < 300 ? '#10b981' : '#ef4444' }}>{log.status}</td>
                    <td style={{ padding: '8px', color: 'var(--color-primary)' }}>{log.latency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'db' && (
          <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '20px' }}>
            <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 700 }}>DB Query Engine</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 700 }}>SELECT TABLE</label>
                <select 
                  value={dbTable}
                  onChange={(e) => setDbTable(e.target.value)}
                  style={{ background: '#020204', border: '1px solid rgba(255,255,255,0.1)', padding: '8px', color: '#fff', borderRadius: '4px' }}
                >
                  <option value="users">users</option>
                  <option value="projects">projects</option>
                  <option value="agents">agents</option>
                </select>
              </div>
              <button 
                id="db-query-btn"
                className="btn-primary" 
                onClick={handleRunQuery}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Run SQL Query
              </button>
            </div>

            <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontWeight: 700 }}>TABLE OUTPUT ROW RESULTS</span>
              <div style={{
                flex: 1, padding: '12px', background: '#020204', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '4px',
                fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-primary)', overflowY: 'auto'
              }}>
                <pre>{JSON.stringify(dbData, null, 2)}</pre>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
