// llmNode.js
// Updated to use BaseNode abstraction

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const inputs = [
    { id: 'system', label: 'System', color: '#f59e0b' },
    { id: 'prompt', label: 'Prompt', color: '#3b82f6' }
  ];

  const outputs = [
    { id: 'response', label: 'Response', color: '#10b981' }
  ];

  const renderContent = (nodeData, updateNodeData) => {
    const model = nodeData.model || 'gpt-3.5-turbo';
    const temperature = nodeData.temperature || 0.7;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div>
          <label style={{ 
            display: 'block', 
            fontSize: '12px', 
            fontWeight: '500', 
            color: '#6b7280', 
            marginBottom: '4px' 
          }}>
            Model:
          </label>
          <select 
            value={model} 
            onChange={(e) => updateNodeData('model', e.target.value)}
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
        <div>
          <label style={{ 
            display: 'block', 
            fontSize: '12px', 
            fontWeight: '500', 
            color: '#6b7280', 
            marginBottom: '4px' 
          }}>
            Temperature: {temperature}
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={temperature}
            onChange={(e) => updateNodeData('temperature', parseFloat(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>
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