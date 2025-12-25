// textNode.js
// Enhanced TextNode with variable detection and auto-resize functionality

import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const textareaRef = useRef(null);
  const [variables, setVariables] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 200, height: 120 });

  // Extract variables from text ({{variableName}} format)
  const extractVariables = (text) => {
    const regex = /\{\{([^}]+)\}\}/g;
    const matches = [];
    let match;
    
    while ((match = regex.exec(text)) !== null) {
      const varName = match[1].trim();
      // Validate JavaScript variable name
      if (/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(varName)) {
        if (!matches.includes(varName)) {
          matches.push(varName);
        }
      }
    }
    
    return matches;
  };

  // Auto-resize textarea
  const adjustTextareaSize = () => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      textarea.style.height = 'auto';
      textarea.style.width = 'auto';
      
      const newHeight = Math.max(60, textarea.scrollHeight);
      const newWidth = Math.max(180, Math.min(400, textarea.scrollWidth + 20));
      
      textarea.style.height = newHeight + 'px';
      
      setDimensions({
        width: newWidth + 40, // Add padding for node container
        height: newHeight + 80 // Add space for header and padding
      });
    }
  };

  const outputs = [
    { id: 'output', label: 'Text Output', color: '#8b5cf6' }
  ];

  // Create dynamic inputs based on variables
  const inputs = variables.map(varName => ({
    id: varName,
    label: varName,
    color: '#3b82f6'
  }));

  const renderContent = (nodeData, updateNodeData) => {
    const currText = nodeData.text || '{{input}}';

    const handleTextChange = (e) => {
      const newText = e.target.value;
      updateNodeData('text', newText);
      
      // Extract and update variables
      const newVariables = extractVariables(newText);
      setVariables(newVariables);
      
      // Auto-resize
      setTimeout(adjustTextareaSize, 0);
    };

    useEffect(() => {
      const initialVariables = extractVariables(currText);
      setVariables(initialVariables);
      setTimeout(adjustTextareaSize, 0);
    }, [currText]);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ 
          display: 'block', 
          fontSize: '12px', 
          fontWeight: '500', 
          color: '#6b7280', 
          marginBottom: '4px' 
        }}>
          Text Content:
        </label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          placeholder="Enter text with variables like {{variableName}}"
          style={{
            width: '100%',
            minHeight: '60px',
            padding: '8px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            fontSize: '12px',
            fontFamily: 'monospace',
            resize: 'none',
            overflow: 'hidden',
            lineHeight: '1.4'
          }}
        />
        {variables.length > 0 && (
          <div style={{ 
            fontSize: '11px', 
            color: '#6b7280',
            backgroundColor: '#f3f4f6',
            padding: '6px 8px',
            borderRadius: '4px'
          }}>
            Variables: {variables.join(', ')}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ position: 'relative' }}>
      <BaseNode
        id={id}
        data={data}
        nodeType="text"
        title="Text"
        inputs={inputs}
        outputs={outputs}
        backgroundColor="#f3e8ff"
        borderColor="#8b5cf6"
        minWidth={dimensions.width}
        minHeight={dimensions.height}
        children={renderContent}
      />
    </div>
  );
};