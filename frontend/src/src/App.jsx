import React, { useState, useEffect } from 'react';
import ThreeScene from './components/ThreeScene';
import CodeRain from './components/CodeRain';
import Dashboard from './components/Dashboard';
import Sandbox from './components/Sandbox';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';

export default function App() {
  const [route, setRoute] = useState(window.location.hash || '#/');
  const [idea, setIdea] = useState('Build an AI Healthcare Platform');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLaunch = () => {
    if (idea.trim()) {
      window.location.hash = '#/dashboard';
    }
  };

  return (
    <div style={{
      position: 'relative',
      height: '100vh',
      width: '100vw',
      background: 'var(--bg-primary)',
      overflow: 'hidden'
    }}>
      {/* Background Neon Grid */}
      <div className="grid-bg" />

      {/* Background Floating Orbs */}
      <div className="orb orb-purple" />
      <div className="orb orb-blue" />
      <div className="orb orb-cyan" />

      {/* 3D WebGL Accretion Disk */}
      <ThreeScene />

      {/* Code Rain Matrix */}
      <CodeRain />

      {/* Screen Router */}
      <AnimatePresence mode="wait">
        {route === '#/sandbox' ? (
          <motion.div
            key="sandbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ height: '100%', width: '100%', zIndex: 10, position: 'relative' }}
          >
            <Sandbox idea={idea} />
          </motion.div>
        ) : route === '#/dashboard' ? (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ height: '100%', width: '100%', zIndex: 10, position: 'relative' }}
          >
            <Dashboard 
              initialIdea={idea} 
              onBack={() => window.location.hash = '#/'} 
            />
          </motion.div>
        ) : (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5 }}
            style={{
              height: '100vh',
              width: '100vw',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: 10,
              position: 'relative'
            }}
          >
            <div 
              className="glass-panel" 
              style={{
                width: '100%',
                maxWidth: '520px',
                padding: '40px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              <div>
                <h1 className="text-gradient" style={{ fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>
                  NEXUS AI
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>
                  Orchestrate seven collaborative AI agents in an autonomous software factory.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left' }}>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Startup Idea
                </label>
                <input
                  id="welcome-input"
                  type="text"
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="e.g. Build an AI Healthcare Platform"
                  style={{
                    background: '#020306',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '6px',
                    padding: '12px 16px',
                    color: '#fff',
                    fontSize: '13px',
                    outline: 'none',
                    fontFamily: 'var(--font-sans)',
                    transition: 'var(--transition-smooth)'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>

              <button 
                id="welcome-launch-btn"
                className="btn-primary" 
                onClick={handleLaunch}
                style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
              >
                Launch Sandbox <Play size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
