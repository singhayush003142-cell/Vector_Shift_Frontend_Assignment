

import React from 'react';

export const DraggableNode = ({ type, label, color = '#667eea' }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  const baseStyle = {
    cursor: 'grab',
    minWidth: '100px',
    height: '70px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    borderRadius: '12px',
    backgroundColor: color,
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    transition: 'all 0.2s ease',
    border: '2px solid transparent',
    position: 'relative',
    overflow: 'hidden'
  };

  const labelStyle = {
    color: '#ffffff',
    fontSize: '12px',
    fontWeight: '600',
    textAlign: 'center',
    textShadow: '0 1px 2px rgba(0,0,0,0.3)',
    zIndex: 2,
    position: 'relative'
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      style={baseStyle}
      draggable
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px) scale(1.02)';
        e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0) scale(1)';
        e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
      }}
    >
      <span style={labelStyle}>{label}</span>
    </div>
  );
};