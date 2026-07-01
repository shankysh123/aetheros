import React, { useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Terminal({ logs }) {
  const terminalEndRef = useRef(null);

  // Auto scroll to bottom whenever logs list grows
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const getLogColor = (log) => {
    if (log.includes('[PM]')) return 'var(--color-primary)';
    if (log.includes('[ARCHITECT]')) return 'var(--color-cyan)';
    if (log.includes('[BACKEND]')) return '#3b82f6';
    if (log.includes('[FRONTEND]')) return '#f43f5e';
    if (log.includes('[QA]')) return '#10b981';
    if (log.includes('[SECURITY]')) return '#fbbf24';
    if (log.includes('[DEVOPS]')) return '#a78bfa';
    if (log.includes('SUCCESS') || log.includes('successfully') || log.includes('passed')) return '#10b981';
    if (log.includes('ERROR') || log.includes('vulnerability')) return '#ef4444';
    return '#f8fafc';
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      background: 'rgba(5, 5, 8, 0.9)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: 'inset 0 0 20px rgba(0,0,0,0.8)'
    }}>
      {/* Terminal Title Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 16px',
        background: '#0d0e15',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
          <TerminalIcon size={14} className="text-purple-400" />
          <span style={{ fontFamily: 'var(--font-mono)' }}>nexus-agent-runner@terminal</span>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', display: 'block' }}></span>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#fbbf24', display: 'block' }}></span>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10b981', display: 'block' }}></span>
        </div>
      </div>

      {/* Terminal Output Stream */}
      <div style={{
        flex: 1,
        padding: '16px',
        overflowY: 'auto',
        fontFamily: 'var(--font-mono)',
        fontSize: '12px',
        lineHeight: 1.6,
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
      }}>
        {logs.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
            System idle. Enter a startup idea to initialize the agent collaborative workflow...
          </div>
        ) : (
          logs.map((log, index) => (
            <div key={index} style={{
              color: getLogColor(log),
              display: 'flex',
              alignItems: 'flex-start',
              gap: '6px'
            }}>
              <span style={{ color: 'var(--text-muted)', userSelect: 'none' }}>$</span>
              <span style={{ whiteSpace: 'pre-wrap' }}>{log}</span>
            </div>
          ))
        )}
        <div ref={terminalEndRef} />
      </div>

      {/* Command prompt stub */}
      <div style={{
        padding: '12px 16px',
        background: '#0a0b10',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '12px',
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-mono)'
      }}>
        <span>localhost:root#</span>
        <span style={{
          width: '8px',
          height: '14px',
          background: 'var(--color-primary)',
          display: 'inline-block',
          animation: 'pulseSlow 1s infinite alternate'
        }}></span>
      </div>
    </div>
  );
}
