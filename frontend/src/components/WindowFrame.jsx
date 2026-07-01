import React, { useState, useRef, useEffect } from 'react';
import { Minus, Square, X, Maximize2 } from 'lucide-react';

export default function WindowFrame({
  title,
  onClose,
  onMinimize,
  onMaximize,
  isMinimized,
  isMaximized,
  activeFocus,
  onFocus,
  defaultX = 100,
  defaultY = 100,
  defaultWidth = 600,
  defaultHeight = 400,
  zIndex = 100,
  children
}) {
  const [position, setPosition] = useState({ x: defaultX, y: defaultY });
  const [size, setSize] = useState({ width: defaultWidth, height: defaultHeight });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  
  const titlebarRef = useRef(null);
  const resizeRef = useRef(null);
  const dragStart = useRef({ x: 0, y: 0 });
  const positionStart = useRef({ x: 0, y: 0 });
  const sizeStart = useRef({ width: 0, height: 0 });

  // Handle Dragging
  const handlePointerDownDrag = (e) => {
    onFocus();
    if (isMaximized) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    positionStart.current = { ...position };
    titlebarRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMoveDrag = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setPosition({
      x: Math.max(0, positionStart.current.x + dx),
      y: Math.max(40, positionStart.current.y + dy) // Stay below top bar
    });
  };

  const handlePointerUpDrag = (e) => {
    if (!isDragging) return;
    setIsDragging(false);
    titlebarRef.current.releasePointerCapture(e.pointerId);
  };

  // Handle Resizing
  const handlePointerDownResize = (e) => {
    e.stopPropagation();
    onFocus();
    if (isMaximized) return;
    setIsResizing(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    sizeStart.current = { ...size };
    resizeRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMoveResize = (e) => {
    if (!isResizing) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setSize({
      width: Math.max(280, sizeStart.current.width + dx),
      height: Math.max(200, sizeStart.current.height + dy)
    });
  };

  const handlePointerUpResize = (e) => {
    if (!isResizing) return;
    setIsResizing(false);
    resizeRef.current.releasePointerCapture(e.pointerId);
  };

  if (isMinimized) return null;

  const windowStyle = isMaximized
    ? {
        position: 'fixed',
        top: '40px',
        left: 0,
        width: '100vw',
        height: 'calc(100vh - 120px)', // Avoid dock and top bar
        zIndex: zIndex
      }
    : {
        position: 'absolute',
        top: `${position.y}px`,
        left: `${position.x}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex: zIndex
      };

  return (
    <div
      className={`hologram-window ${activeFocus ? 'active-focus' : ''}`}
      style={windowStyle}
      onPointerDown={onFocus}
    >
      {/* Titlebar / Drag Handle */}
      <div
        ref={titlebarRef}
        className="window-titlebar"
        onPointerDown={handlePointerDownDrag}
        onPointerMove={handlePointerMoveDrag}
        onPointerUp={handlePointerUpDrag}
      >
        <span style={{
          fontSize: '11px',
          fontFamily: 'var(--font-mono)',
          fontWeight: 700,
          color: activeFocus ? 'var(--color-primary)' : 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}>
          🛰️ AetherOS://{title}
        </span>

        {/* Window controls */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }} onPointerDown={e => e.stopPropagation()}>
          <button
            onClick={onMinimize}
            style={{
              background: 'rgba(255,255,255,0.04)', border: 'none', width: '22px', height: '22px',
              borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-secondary)', cursor: 'pointer'
            }}
          >
            <Minus size={11} />
          </button>
          <button
            onClick={onMaximize}
            style={{
              background: 'rgba(255,255,255,0.04)', border: 'none', width: '22px', height: '22px',
              borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-secondary)', cursor: 'pointer'
            }}
          >
            <Square size={9} />
          </button>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(239,68,68,0.1)', border: 'none', width: '22px', height: '22px',
              borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#ef4444', cursor: 'pointer'
            }}
          >
            <X size={11} />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="window-content">
        {children}
      </div>

      {/* Resize Handle (hidden in maximized state) */}
      {!isMaximized && (
        <div
          ref={resizeRef}
          onPointerDown={handlePointerDownResize}
          onPointerMove={handlePointerMoveResize}
          onPointerUp={handlePointerUpResize}
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: '12px',
            height: '12px',
            background: 'transparent',
            cursor: 'nwse-resize',
            zIndex: 10,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-end',
            padding: '2px'
          }}
        >
          {/* Subtle resize indicator lines */}
          <svg width="6" height="6" viewBox="0 0 6 6">
            <line x1="6" y1="0" x2="0" y2="6" stroke="rgba(0, 240, 255, 0.4)" strokeWidth="1" />
            <line x1="6" y1="3" x2="3" y2="6" stroke="rgba(0, 240, 255, 0.4)" strokeWidth="1" />
          </svg>
        </div>
      )}
    </div>
  );
}
