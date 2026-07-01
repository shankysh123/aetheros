import React, { useEffect, useRef } from 'react';

export default function CodeRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const words = [
      'NEXUS', 'AI', 'AGENT', 'PIPELINE', 'FASTAPI', 'SYSTEM', 'PYTHON', 'REACT', 'POSTGRES', 'DOCKER', '01', '10'
    ];
    
    const fontSize = 11;
    const columns = Math.floor(canvas.width / 95);
    
    const drops = [];
    const dropWords = [];
    const speeds = [];
    
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -canvas.height;
      dropWords[i] = words[Math.floor(Math.random() * words.length)];
      speeds[i] = 1.0 + Math.random() * 2.0;
    }

    let animationId;
    const draw = () => {
      ctx.fillStyle = 'rgba(2, 3, 6, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < columns; i++) {
        const text = dropWords[i];
        const x = i * 95 + 15;
        const y = drops[i];

        ctx.shadowBlur = 6;
        if (i % 2 === 0) {
          ctx.fillStyle = 'rgba(0, 240, 255, 0.25)'; // Ice Blue
          ctx.shadowColor = 'rgba(0, 240, 255, 0.4)';
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'; // White
          ctx.shadowColor = 'rgba(255, 255, 255, 0.2)';
        }

        ctx.fillText(text, x, y);
        ctx.shadowBlur = 0;

        drops[i] += speeds[i];

        if (drops[i] > canvas.height) {
          drops[i] = Math.random() * -80;
          dropWords[i] = words[Math.floor(Math.random() * words.length)];
          speeds[i] = 1.0 + Math.random() * 2.0;
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
        opacity: 0.5
      }}
    />
  );
}
