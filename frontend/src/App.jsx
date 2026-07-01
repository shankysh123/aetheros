import React, { useState } from 'react';
import ThreeScene from './components/ThreeScene';
import CodeRain from './components/CodeRain';
import BiosBoot from './components/BiosBoot';
import Desktop from './components/Desktop';

export default function App() {
  const [bootState, setBootState] = useState('bios'); // 'bios' | 'auth_desktop'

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

      {/* 3D WebGL Accretion Disk (Desktop Background) */}
      <ThreeScene />

      {/* Code Rain Matrix Overlay */}
      <CodeRain />

      {/* Screen Loader / Desktop OS Mode Router */}
      {bootState === 'bios' ? (
        <BiosBoot onBootComplete={() => setBootState('auth_desktop')} />
      ) : (
        <Desktop onLock={() => setBootState('bios')} />
      )}
    </div>
  );
}
