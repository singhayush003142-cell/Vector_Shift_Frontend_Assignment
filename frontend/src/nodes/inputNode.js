// inputNode.js
// Updated to use BaseNode abstraction

import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const outputs = [
    { id: 'value', label: 'Output', color: '#10b981' }
  ];

  const renderContent = (nodeData, updateNodeData) => {
    const currName = nodeData.inputName || id.replace('customInput-', 'input_');
    const inputType = nodeData.inputType || 'Text';

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
            Name:
          </label>
          <input 
            type="text" 
            value={currName}
            onChange={(e) => updateNodeData('inputName', e.target.value)}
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
            onChange={(e) => updateNodeData('inputType', e.target.value)}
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