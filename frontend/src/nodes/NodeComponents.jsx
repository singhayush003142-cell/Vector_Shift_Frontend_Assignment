// src/nodes/NodeComponents.jsx - All node type implementations

import React, { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode.jsx';

// Input Node
export const InputNode = ({ id, data }) => {
  const outputs = [
    { id: 'value', label: 'Output', color: '#10b981' }
  ];

  const renderContent = (nodeData) => {
    const [currName, setCurrName] = useState(nodeData.inputName || id.replace('customInput-', 'input_'));
    const [inputType, setInputType] = useState(nodeData.inputType || 'Text');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
            Name:
          </label>
          <input 
            type="text" 
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
            style={{
              width: '100%',
              padding: '6px 8px',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '12px'
            }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
            Type:
          </label>
          <select 
            value={inputType} 
            onChange={(e) => setInputType(e.target.value)}
            style={{
              width: '100%',
              padding: '6px 8px',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '12px'
            }}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
    );
  };

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="input"
      title="Input"
      outputs={outputs}
      backgroundColor="#ecfdf5"
      borderColor="#10b981"
      children={renderContent}
    />
  );
};

// Output Node
export const OutputNode = ({ id, data }) => {
  const inputs = [
    { id: 'value', label: 'Input', color: '#dc2626' }
  ];

  const renderContent = (nodeData) => {
    const [currName, setCurrName] = useState(nodeData.outputName || id.replace('customOutput-', 'output_'));
    const [outputType, setOutputType] = useState(nodeData.outputType || 'Text');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
            Name:
          </label>
          <input 
            type="text" 
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
            style={{
              width: '100%',
              padding: '6px 8px',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '12px'
            }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
            Type:
          </label>
          <select 
            value={outputType} 
            onChange={(e) => setOutputType(e.target.value)}
            style={{
              width: '100%',
              padding: '6px 8px',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '12px'
            }}
          >
            <option value="Text">Text</option>
            <option value="Image">Image</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
    );
  };

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="output"
      title="Output"
      inputs={inputs}
      backgroundColor="#fef2f2"
      borderColor="#dc2626"
      children={renderContent}
    />
  );
};

// LLM Node
export const LLMNode = ({ id, data }) => {
  const inputs = [
    { id: 'system', label: 'System', color: '#f59e0b' },
    { id: 'prompt', label: 'Prompt', color: '#3b82f6' }
  ];

  const outputs = [
    { id: 'response', label: 'Response', color: '#10b981' }
  ];

  const renderContent = (nodeData) => {
    const [model, setModel] = useState(nodeData.model || 'gpt-3.5-turbo');

    return (
      <div>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
          Model:
        </label>
        <select 
          value={model} 
          onChange={(e) => setModel(e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            border: '1px solid #d1d5db',
            borderRadius: '4px',
            fontSize: '12px'
          }}
        >
          <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
          <option value="gpt-4">GPT-4</option>
          <option value="claude-3">Claude-3</option>
        </select>
      </div>
    );
  };

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="llm"
      title="LLM"
      inputs={inputs}
      outputs={outputs}
      backgroundColor="#fef3c7"
      borderColor="#f59e0b"
      children={renderContent}
    />
  );
};

// Enhanced Text Node with Variables
export const TextNode = ({ id, data }) => {
  const textareaRef = useRef(null);
  const [variables, setVariables] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 200, height: 120 });

  // Extract variables from text
  const extractVariables = (text) => {
    const regex = /\{\{([^}]+)\}\}/g;
    const matches = [];
    let match;
    
    while ((match = regex.exec(text)) !== null) {
      const varName = match[1].trim();
      if (/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(varName)) {
        if (!matches.includes(varName)) {
          matches.push(varName);
        }
      }
    }
    
    return matches;
  };

  // Auto-resize functionality
  const adjustTextareaSize = () => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;
      textarea.style.height = 'auto';
      
      const newHeight = Math.max(60, textarea.scrollHeight);
      const newWidth = Math.max(180, Math.min(400, textarea.scrollWidth + 20));
      
      textarea.style.height = newHeight + 'px';
      
      setDimensions({
        width: newWidth + 40,
        height: newHeight + 80
      });
    }
  };

  const outputs = [
    { id: 'output', label: 'Text Output', color: '#8b5cf6' }
  ];

  // Dynamic inputs based on variables
  const inputs = variables.map(varName => ({
    id: varName,
    label: varName,
    color: '#3b82f6'
  }));

  const renderContent = (nodeData) => {
    const [currText, setCurrText] = useState(nodeData.text || '{{input}}');

    const handleTextChange = (e) => {
      const newText = e.target.value;
      setCurrText(newText);
      
      const newVariables = extractVariables(newText);
      setVariables(newVariables);
      
      setTimeout(adjustTextareaSize, 0);
    };

    useEffect(() => {
      const initialVariables = extractVariables(currText);
      setVariables(initialVariables);
      setTimeout(adjustTextareaSize, 0);
    }, [currText]);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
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
  );
};