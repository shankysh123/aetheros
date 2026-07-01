import React from 'react';
import { Check, Loader2 } from 'lucide-react';

export default function AgentNode({ name, role, avatar, status, confidence, task, isActive, onClick }) {
  let borderStyle = '1px solid rgba(255, 255, 255, 0.05)';
  let glowStyle = 'none';
  let avatarBorder = '2px solid rgba(255, 255, 255, 0.1)';
  
  if (status === 'thinking') {
    borderStyle = '1px solid var(--color-primary)';
    glowStyle = 'var(--shadow-neon-amber)';
    avatarBorder = '2px solid var(--color-primary)';
  } else if (status === 'done') {
    borderStyle = '1px solid #10b981';
    glowStyle = '0 0 15px rgba(16, 185, 129, 0.15)';
    avatarBorder = '2px solid #10b981';
  } else if (isActive) {
    borderStyle = '1px solid #fff';
    glowStyle = 'var(--shadow-neon-white)';
    avatarBorder = '2px solid #fff';
  }

  return (
    <div
      onClick={onClick}
      style={{
        padding: '14px',
        border: borderStyle,
        borderRadius: '10px',
        background: isActive ? 'rgba(255, 255, 255, 0.03)' : 'rgba(11, 11, 12, 0.4)',
        cursor: 'pointer',
        boxShadow: glowStyle,
        transition: 'var(--transition-smooth)',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        position: 'relative',
        overflow: 'hidden'
      }}
      className="agent-node-card"
    >
      {status === 'thinking' && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, transparent, var(--color-primary), transparent)',
          animation: 'scan 2s linear infinite'
        }} />
      )}

      {/* Header Info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          background: '#18181b',
          border: avatarBorder,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '16px',
          flexShrink: 0
        }}>
          {avatar}
        </div>
        
        <div style={{ flex: 1, minWidth: 0 }}>
          <h4 style={{ fontSize: '13px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {name}
          </h4>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
            {role}
          </span>
        </div>

        <div>
          {status === 'thinking' && <Loader2 className="animate-spin" size={12} style={{ color: 'var(--color-primary)', animation: 'spin 1.5s linear infinite' }} />}
          {status === 'done' && <Check size={12} style={{ color: '#10b981' }} />}
          {status === 'idle' && <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'block' }}></span>}
        </div>
      </div>

      {/* Task description */}
      <p style={{
        fontSize: '10.5px',
        color: 'var(--text-secondary)',
        lineHeight: 1.4,
        marginTop: '2px',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }}>
        {task}
      </p>

      {/* Confidence slider */}
      <div style={{ marginTop: '2px' }}>
        <div style={{ width: '100%', height: '3px', background: '#18181b', borderRadius: '1.5px', overflow: 'hidden' }}>
          <div style={{
            width: `${confidence}%`,
            height: '100%',
            background: status === 'done' ? '#10b981' : 'var(--color-primary)',
            borderRadius: '1.5px',
            transition: 'width 0.5s ease-out'
          }} />
        </div>
      </div>
    </div>
  );
}
