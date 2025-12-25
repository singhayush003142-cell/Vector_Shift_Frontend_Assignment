// outputNode.js
// Updated to use BaseNode abstraction

import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const inputs = [
    { id: 'value', label: 'Input', color: '#dc2626' }
  ];

  const renderContent = (nodeData, updateNodeData) => {
    const currName = nodeData.outputName || id.replace('customOutput-', 'output_');
    const outputType = nodeData.outputType || 'Text';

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
            Name:
          </label>
          <input 
            type="text" 
            value={currName}
            onChange={(e) => updateNodeData('outputName', e.target.value)}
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
          <label style={{ 
            display: 'block', 
            fontSize: '12px', 
            fontWeight: '500', 
            color: '#6b7280', 
            marginBottom: '4px' 
          }}>
            Type:
          </label>
          <select 
            value={outputType} 
            onChange={(e) => updateNodeData('outputType', e.target.value)}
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
            <option value="JSON">JSON</option>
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