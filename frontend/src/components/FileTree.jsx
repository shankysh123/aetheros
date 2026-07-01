import React from 'react';
import { Folder, FileCode, FileText, ChevronDown, ChevronRight, Settings } from 'lucide-react';

export default function FileTree({ files, selectedFile, onSelectFile }) {
  // Define tree folders structure based on generated files
  const structure = [
    {
      name: "specifications",
      isFolder: true,
      children: [
        { name: "PRD.md", path: "specifications/PRD.md" },
        { name: "architecture.md", path: "specifications/architecture.md" }
      ]
    },
    {
      name: "backend",
      isFolder: true,
      children: [
        { name: "backend_api.py", path: "backend/backend_api.py" },
        { name: "test_suite.py", path: "backend/test_suite.py" }
      ]
    },
    {
      name: "frontend",
      isFolder: true,
      children: [
        { name: "App.jsx", path: "frontend/App.jsx" }
      ]
    },
    {
      name: "deploy",
      isFolder: true,
      children: [
        { name: "security_audit.md", path: "deploy/security_audit.md" },
        { name: "docker-compose.yml", path: "deploy/docker-compose.yml" }
      ]
    }
  ];

  const getFileIcon = (fileName) => {
    if (fileName.endsWith('.py')) return <FileCode size={14} style={{ color: '#3b82f6' }} />;
    if (fileName.endsWith('.jsx') || fileName.endsWith('.js')) return <FileCode size={14} style={{ color: '#fb7185' }} />;
    if (fileName.endsWith('.md')) return <FileText size={14} style={{ color: 'var(--color-primary)' }} />;
    if (fileName.endsWith('.yml') || fileName.endsWith('.yaml') || fileName === 'Dockerfile') return <Settings size={14} style={{ color: '#a78bfa' }} />;
    return <FileText size={14} style={{ color: '#94a3b8' }} />;
  };

  const renderItem = (item) => {
    if (item.isFolder) {
      // Check if folder contains any files that have actually been created in our simulation state
      const activeChildren = item.children.filter(child => files[child.path] !== undefined);
      if (activeChildren.length === 0) return null;

      return (
        <div key={item.name} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '13px',
            fontWeight: 600,
            color: 'var(--text-primary)',
            padding: '4px 8px',
            userSelect: 'none'
          }}>
            <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
            <Folder size={14} style={{ color: 'var(--color-cyan)' }} />
            <span>{item.name}</span>
          </div>
          <div style={{ paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {activeChildren.map(child => renderFile(child))}
          </div>
        </div>
      );
    }
  };

  const renderFile = (file) => {
    const isSelected = selectedFile === file.path;
    return (
      <div
        key={file.path}
        onClick={() => onSelectFile(file.path)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
          color: isSelected ? '#fff' : 'var(--text-secondary)',
          background: isSelected ? 'rgba(168, 85, 247, 0.12)' : 'transparent',
          border: isSelected ? '1px solid rgba(168, 85, 247, 0.2)' : '1px solid transparent',
          padding: '6px 10px',
          borderRadius: '6px',
          cursor: 'pointer',
          transition: 'var(--transition-smooth)'
        }}
        className="file-tree-item"
      >
        {getFileIcon(file.name)}
        <span style={{ fontFamily: 'var(--font-mono)' }}>{file.name}</span>
      </div>
    );
  };

  const activeFilesCount = Object.keys(files).length;

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      background: 'rgba(10, 11, 16, 0.5)',
      borderRight: '1px solid rgba(255, 255, 255, 0.05)'
    }}>
      {/* File Tree Header */}
      <div style={{
        padding: '16px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)' }}>
          Workspace Files
        </span>
        <span style={{
          fontSize: '10px',
          fontFamily: 'var(--font-mono)',
          background: 'rgba(255,255,255,0.05)',
          padding: '2px 6px',
          borderRadius: '4px',
          color: 'var(--text-secondary)'
        }}>
          {activeFilesCount} / 7
        </span>
      </div>

      {/* Directory listing */}
      <div style={{
        flex: 1,
        padding: '12px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        {activeFilesCount === 0 ? (
          <div style={{
            color: 'var(--text-muted)',
            fontSize: '11px',
            fontStyle: 'italic',
            textAlign: 'center',
            marginTop: '20px'
          }}>
            No files compiled yet.
          </div>
        ) : (
          structure.map(item => renderItem(item))
        )}
      </div>
    </div>
  );
}
