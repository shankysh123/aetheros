import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, ShieldCheck, Key } from 'lucide-react';

export default function BiosBoot({ onBootComplete }) {
  const [logs, setLogs] = useState([]);
  const [showLogin, setShowLogin] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('••••••••');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const bootLogs = [
    "AETHER CORE KERNEL BOOT LOADER v1.1.0-BUILD.402",
    "--------------------------------------------------",
    "INITIALIZING QUANTUM COGNITIVE ARRAYS...",
    "CPU CORE ASSIGNMENTS: 128 COGNITIVE CORES OK",
    "SYSTEM REGISTERS: CACHED VECTORS AT 12.4M VECTOR_SIZE",
    "MOUNTING DATABASE NETWORKS...",
    "DB_ERR: POSTGRESQL HOST DISCONNECTED OR UNAVAILABLE",
    "DB_RESOLVER: INITIALIZING RESILIENT RECOVERY SUBROUTINES...",
    "DB_OK: FALLBACK TO SQLITE DATABASE MOUNTED AT ./nexusdb.db",
    "SYNCING PERSISTENT USER SETTINGS... CONFIG MATCHED",
    "ESTABLISHING WEBSOCKET TELEMETRY BROKER... ONLINE",
    "WAKE_WORD: 'Aether' DETECTOR CALIBRATED [EMOTION DETECTOR ON]",
    "MULTI-AGENT WORKSPACE INTERFACES LOADED:",
    "  > PM Node [ONLINE]",
    "  > Architect Node [ONLINE]",
    "  > Backend Node [ONLINE]",
    "  > Frontend Node [ONLINE]",
    "  > QA Node [ONLINE]",
    "  > Security Node [ONLINE]",
    "  > DevOps Node [ONLINE]",
    "COGNITIVE AGENT ROUTING INTERCONNECTS STABLE.",
    "AETHEROS READY. SECURITY AUTHORIZATION REQUIRED."
  ];

  useEffect(() => {
    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < bootLogs.length) {
        setLogs(prev => [...prev, bootLogs[currentIdx]]);
        currentIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setShowLogin(true);
        }, 600);
      }
    }, 180);

    return () => clearInterval(interval);
  }, []);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsAuthenticating(true);
    setTimeout(() => {
      onBootComplete();
    }, 1200);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: '#010102',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
      color: 'var(--color-primary)',
      fontFamily: 'var(--font-mono)'
    }}>
      <div className="scanline" />

      {!showLogin ? (
        <div style={{ width: '100%', maxWidth: '800px', height: '80vh', overflowY: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Terminal size={18} className="animate-pulse" />
            <span style={{ fontWeight: 700, fontSize: '13px', letterSpacing: '2px' }}>AETHERCORE COGNITIVE BOOT</span>
          </div>
          <div className="bios-text" style={{ fontSize: '12px' }}>
            {logs.map((log, idx) => (
              <div key={idx} style={{ marginBottom: '6px' }}>
                <span style={{ color: 'rgba(0, 240, 255, 0.4)' }}>[BOOT]</span> {log}
              </div>
            ))}
            <span style={{
              width: '8px',
              height: '15px',
              background: 'var(--color-primary)',
              display: 'inline-block',
              animation: 'scan 1s step-end infinite',
              verticalAlign: 'middle',
              marginLeft: '4px'
            }}></span>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-panel"
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '30px',
            border: '1px solid rgba(0, 240, 255, 0.3)',
            boxShadow: '0 0 35px rgba(0, 240, 255, 0.25)',
            background: 'rgba(5, 7, 14, 0.85)',
            textAlign: 'center'
          }}
        >
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            border: '1px solid var(--color-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px',
            boxShadow: '0 0 15px rgba(0, 240, 255, 0.3)'
          }}>
            <ShieldCheck size={24} />
          </div>

          <h2 style={{ fontSize: '16px', fontWeight: 800, letterSpacing: '2px', marginBottom: '6px', color: '#fff' }}>
            SYSTEM SECURE LINK
          </h2>
          <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            AETHEROS INTEGRATED DIGITAL TWIN SHELL
          </p>

          <form onSubmit={handleLoginSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', textAlign: 'left' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>OPERATOR IDENTITY</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid rgba(0, 240, 255, 0.2)',
                  borderRadius: '6px',
                  padding: '10px 14px',
                  color: '#fff',
                  fontSize: '12px',
                  fontFamily: 'var(--font-mono)',
                  outline: 'none'
                }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '9px', color: 'var(--text-muted)', fontWeight: 700 }}>DECRYPTION COGNITIVE KEY</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                style={{
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid rgba(0, 240, 255, 0.2)',
                  borderRadius: '6px',
                  padding: '10px 14px',
                  color: '#fff',
                  fontSize: '12px',
                  fontFamily: 'var(--font-mono)',
                  outline: 'none'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                padding: '12px',
                marginTop: '10px',
                fontSize: '11px',
                letterSpacing: '1px'
              }}
            >
              {isAuthenticating ? (
                <span>DECRYPTING CORE KEYS...</span>
              ) : (
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Key size={12} /> ESTABLISH SECURE ACCESS
                </span>
              )}
            </button>
          </form>
        </motion.div>
      )}
    </div>
  );
}
