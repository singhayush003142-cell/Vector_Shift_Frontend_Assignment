// src/nodes/BaseNode.jsx - Enhanced node abstraction with delete functionality

import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store.js';

export const BaseNode = ({ 
  id, 
  data, 
  nodeType, 
  title, 
  inputs = [], 
  outputs = [], 
  children, 
  customStyle = {},
  backgroundColor = '#f8fafc',
  borderColor = '#e2e8f0',
  minWidth = 200,
  minHeight = 120
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const deleteNode = useStore(state => state.deleteNode);

  const baseStyle = {
    minWidth,
    minHeight,
    border: `2px solid ${borderColor}`,
    borderRadius: '12px',
    backgroundColor,
    boxShadow: isHovered 
      ? '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
      : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    padding: '16px',
    position: 'relative',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    transition: 'all 0.2s ease',
    transform: isHovered ? 'scale(1.02)' : 'scale(1)',
    ...customStyle
  };

  const headerStyle = {
    fontSize: '14px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '12px',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const deleteButtonStyle = {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: '#dc2626',
    color: 'white',
    border: '2px solid white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 'bold',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    opacity: isHovered ? 1 : 0,
    transition: 'opacity 0.2s ease',
    zIndex: 1000
  };

  const handleStyle = {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    border: '2px solid #fff',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };

  // Calculate handle positions for multiple inputs/outputs
  const getHandlePosition = (index, total) => {
    if (total === 1) return '50%';
    const spacing = 80 / (total + 1);
    return `${spacing * (index + 1)}%`;
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteNode(id);
  };

  return (
    <div 
      style={baseStyle} 
      className="react-flow-node"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Delete Button */}
      <div
        style={deleteButtonStyle}
        onClick={handleDelete}
        title="Delete Node"
      >
        ×
      </div>

      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={`input-${index}`}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{
            ...handleStyle,
            backgroundColor: input.color || '#3b82f6',
            top: getHandlePosition(index, inputs.length)
          }}
          title={input.label}
        />
      ))}

      {/* Node Header */}
      <div style={headerStyle}>
        <span>{title}</span>
      </div>

      {/* Node Content */}
      <div style={{ flex: 1 }}>
        {children && children(data || {}, () => {})}
      </div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={`output-${index}`}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{
            ...handleStyle,
            backgroundColor: output.color || '#10b981',
            top: getHandlePosition(index, outputs.length)
          }}
          title={output.label}
        />
      ))}
    </div>
  );
};