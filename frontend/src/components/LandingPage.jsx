import React from 'react';
import { motion } from 'framer-motion';
import { Play, Cpu, Shield, Zap, ChevronRight } from 'lucide-react';

export default function LandingPage({ onLaunch }) {
  const agents = [
    { name: 'Product Manager', icon: '🧠', desc: 'Synthesizes market analytics to write fully spec\'d out PRDs.', tech: 'LangGraph, OpenAI' },
    { name: 'System Architect', icon: '📐', desc: 'Maps data models, microservices, and database ER diagrams.', tech: 'PostgreSQL, Mermaid' },
    { name: 'Backend Engineer', icon: '⚙️', desc: 'Spins up robust Python FastAPI servers and handles pub-sub queues.', tech: 'FastAPI, Redis, Kafka' },
    { name: 'Frontend Engineer', icon: '🎨', desc: 'Crafts responsive interfaces, interactive flows, and visual structures.', tech: 'React, Vite, GSAP' },
    { name: 'QA Engineer', icon: '🧪', desc: 'Generates robust test suites and runs simulated regression tests.', tech: 'Pytest, Selenium' },
    { name: 'Security Agent', icon: '🛡️', desc: 'Conducts static application scans (SAST) and audits libraries.', tech: 'Safety, JWT Auth' },
    { name: 'DevOps Specialist', icon: '🚀', desc: 'Packages containers and configures deployment orchestration.', tech: 'Docker, Kubernetes, CI/CD' }
  ];

  return (
    <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
      {/* Sleek Fixed Header */}
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '70px',
        zIndex: 100,
        background: 'rgba(5, 5, 5, 0.7)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 5%'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '30px',
            height: '30px',
            borderRadius: '6px',
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '16px',
            color: '#000'
          }}>N</div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '18px',
            letterSpacing: '1px',
            color: '#fff'
          }}>NEXUS AI</span>
        </div>
        
        <nav style={{ display: 'flex', gap: '25px', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 600 }}>
          <a href="#features" style={{ color: 'inherit', textDecoration: 'none', transition: 'var(--transition-smooth)' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'inherit'}>Features</a>
          <a href="#agents" style={{ color: 'inherit', textDecoration: 'none', transition: 'var(--transition-smooth)' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'inherit'}>Agents</a>
          <a href="#pricing" style={{ color: 'inherit', textDecoration: 'none', transition: 'var(--transition-smooth)' }} onMouseOver={(e) => e.target.style.color = '#fff'} onMouseOut={(e) => e.target.style.color = 'inherit'}>Enterprise</a>
        </nav>

        <button className="btn-primary" onClick={onLaunch} style={{ padding: '8px 18px', fontSize: '13px' }}>
          Launch Sandbox <Play size={12} />
        </button>
      </header>

      {/* Main Page Container */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '120px 20px 60px' }}>
        
        {/* HERO SECTION */}
        <section style={{ 
          minHeight: '75vh', 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center',
          textAlign: 'center',
          position: 'relative',
          padding: '40px 0'
        }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span style={{
              background: 'rgba(245, 158, 11, 0.06)',
              border: '1px solid rgba(245, 158, 11, 0.2)',
              borderRadius: '20px',
              padding: '5px 14px',
              fontSize: '11px',
              fontWeight: 700,
              color: 'var(--color-primary)',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '20px',
              display: 'inline-block'
            }}>
              Autonomous Software Engineering
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
              lineHeight: 1.15,
              marginBottom: '20px',
              fontWeight: 700,
              maxWidth: '850px'
            }}
          >
            Build Production Codebases with <br />
            <span className="text-gradient">Collaborative AI Agents</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              fontSize: '16px',
              color: 'var(--text-secondary)',
              maxWidth: '600px',
              lineHeight: 1.5,
              marginBottom: '36px'
            }}
          >
            A minimal sandbox where Product Managers, Backend Engineers, and Security Agents collaborate synchronously to build and test applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <button className="btn-primary" onClick={onLaunch} style={{ padding: '14px 32px' }}>
              Launch Sandbox <Play size={14} />
            </button>
            <a href="#features" className="btn-secondary" style={{ padding: '14px 32px' }}>
              Learn More <ChevronRight size={14} />
            </a>
          </motion.div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" style={{ padding: '70px 0', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontSize: '28px', marginBottom: '12px' }} className="text-gradient-amber">Unified Agent Operations</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', margin: '0 auto', fontSize: '14px' }}>
              Watch code compilation, schema structures, and unit test logs stream side-by-side in real-time.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            <div className="glass-panel" style={{ padding: '24px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(245, 158, 11, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', color: 'var(--color-primary)' }}>
                <Cpu size={20} />
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>Collaborative State</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>
                Specialized agents work in sequence, passing specifications and configurations automatically.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '24px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(245, 158, 11, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', color: 'var(--color-primary)' }}>
                <Zap size={20} />
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>Live Code Streaming</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>
                Python endpoints, React components, and test scripts stream into the workspace character-by-character.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '24px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(245, 158, 11, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', color: 'var(--color-primary)' }}>
                <Shield size={20} />
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>Security Clearances</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>
                QA agents run regression scripts while Security agents audit database variables and packages.
              </p>
            </div>
          </div>
        </section>

        {/* AI AGENTS GRID */}
        <section id="agents" style={{ padding: '70px 0', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>The Software Company Nodes</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', margin: '0 auto', fontSize: '14px' }}>
              Seven specialized workspace roles operating coordinates on a circular pipeline loop.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px'
          }}>
            {agents.map((agent) => (
              <motion.div
                key={agent.name}
                className="glass-card"
                style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}
                whileHover={{ y: -2 }}
              >
                <div style={{ fontSize: '24px' }}>{agent.icon}</div>
                <h3 style={{ fontSize: '16px', fontWeight: 600 }}>{agent.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '12px', lineHeight: 1.4, flex: 1 }}>{agent.desc}</p>
                <div style={{
                  fontSize: '10px',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--color-primary)',
                  background: 'rgba(245, 158, 11, 0.06)',
                  padding: '3px 6px',
                  borderRadius: '3px',
                  width: 'fit-content'
                }}>
                  {agent.tech}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ENTERPRISE PRICING */}
        <section id="pricing" style={{ padding: '70px 0', borderTop: '1px solid rgba(255, 255, 255, 0.05)', textAlign: 'center' }}>
          <div style={{
            maxWidth: '450px',
            margin: '0 auto',
            padding: '36px',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.01) 0%, rgba(245, 158, 11, 0.02) 100%)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '16px',
            boxShadow: 'var(--shadow-neon-amber)'
          }} className="glass-panel">
            <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Developer Sandbox</h3>
            <div style={{ fontSize: '42px', fontWeight: 700, margin: '15px 0', fontFamily: 'var(--font-display)' }}>
              $0 <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>/ forever</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '24px', lineHeight: 1.5 }}>
              Perfect for demonstrating multi-agent workflows. Execute code streams and watch visual pipelines compile.
            </p>
            <button className="btn-primary" onClick={onLaunch} style={{ width: '100%', justifyContent: 'center' }}>
              Launch Console
            </button>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{
          marginTop: '60px',
          paddingTop: '24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          display: 'flex',
          justifyContent: 'between',
          flexWrap: 'wrap',
          gap: '15px',
          color: 'var(--text-muted)',
          fontSize: '11px'
        }}>
          <div>© {new Date().getFullYear()} NEXUS AI SOFTWARE COMPANY. Built with React & FastAPI.</div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Documentation</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Security</a>
          </div>
        </footer>

      </div>
    </div>
  );
}
