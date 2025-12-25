// New nodes demonstrating the BaseNode abstraction

import { BaseNode } from './BaseNode';

// 1. Math Node - Performs mathematical operations
export const MathNode = ({ id, data }) => {
  const inputs = [
    { id: 'a', label: 'Number A', color: '#3b82f6' },
    { id: 'b', label: 'Number B', color: '#3b82f6' }
  ];

  const outputs = [
    { id: 'result', label: 'Result', color: '#059669' }
  ];

  const renderContent = (nodeData, updateNodeData) => {
    const operation = nodeData.operation || 'add';

    return (
      <div>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
          Operation:
        </label>
        <select 
          value={operation} 
          onChange={(e) => updateNodeData('operation', e.target.value)}
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '12px' }}
        >
          <option value="add">Add (+)</option>
          <option value="subtract">Subtract (-)</option>
          <option value="multiply">Multiply (×)</option>
          <option value="divide">Divide (÷)</option>
        </select>
      </div>
    );
  };

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="math"
      title="Math"
      inputs={inputs}
      outputs={outputs}
      backgroundColor="#dbeafe"
      borderColor="#3b82f6"
      children={renderContent}
    />
  );
};

// 2. Filter Node - Filters data based on conditions
export const FilterNode = ({ id, data }) => {
  const inputs = [
    { id: 'input', label: 'Data Input', color: '#7c3aed' }
  ];

  const outputs = [
    { id: 'filtered', label: 'Filtered', color: '#059669' },
    { id: 'rejected', label: 'Rejected', color: '#dc2626' }
  ];

  const renderContent = (nodeData, updateNodeData) => {
    const condition = nodeData.condition || 'equals';
    const value = nodeData.value || '';

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
            Condition:
          </label>
          <select 
            value={condition} 
            onChange={(e) => updateNodeData('condition', e.target.value)}
            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '12px' }}
          >
            <option value="equals">Equals</option>
            <option value="contains">Contains</option>
            <option value="greater">Greater than</option>
            <option value="less">Less than</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
            Value:
          </label>
          <input 
            type="text" 
            value={value}
            onChange={(e) => updateNodeData('value', e.target.value)}
            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '12px' }}
            placeholder="Filter value"
          />
        </div>
      </div>
    );
  };

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="filter"
      title="Filter"
      inputs={inputs}
      outputs={outputs}
      backgroundColor="#ede9fe"
      borderColor="#7c3aed"
      children={renderContent}
    />
  );
};

// 3. Transform Node - Transforms data format
export const TransformNode = ({ id, data }) => {
  const inputs = [
    { id: 'input', label: 'Raw Data', color: '#ea580c' }
  ];

  const outputs = [
    { id: 'output', label: 'Transformed', color: '#059669' }
  ];

  const renderContent = (nodeData, updateNodeData) => {
    const transformation = nodeData.transformation || 'uppercase';

    return (
      <div>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
          Transform:
        </label>
        <select 
          value={transformation} 
          onChange={(e) => updateNodeData('transformation', e.target.value)}
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '12px' }}
        >
          <option value="uppercase">UPPERCASE</option>
          <option value="lowercase">lowercase</option>
          <option value="json">To JSON</option>
          <option value="csv">To CSV</option>
          <option value="trim">Trim Whitespace</option>
        </select>
      </div>
    );
  };

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="transform"
      title="Transform"
      inputs={inputs}
      outputs={outputs}
      backgroundColor="#fed7aa"
      borderColor="#ea580c"
      children={renderContent}
    />
  );
};

// 4. Delay Node - Adds time delay to processing
export const DelayNode = ({ id, data }) => {
  const inputs = [
    { id: 'input', label: 'Input', color: '#0891b2' }
  ];

  const outputs = [
    { id: 'output', label: 'Delayed Output', color: '#059669' }
  ];

  const renderContent = (nodeData, updateNodeData) => {
    const delay = nodeData.delay || 1000;
    const unit = nodeData.unit || 'ms';

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
            Delay: {delay} {unit}
          </label>
          <input
            type="range"
            min="100"
            max="10000"
            step="100"
            value={delay}
            onChange={(e) => updateNodeData('delay', parseInt(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
            Unit:
          </label>
          <select 
            value={unit} 
            onChange={(e) => updateNodeData('unit', e.target.value)}
            style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '12px' }}
          >
            <option value="ms">Milliseconds</option>
            <option value="s">Seconds</option>
          </select>
        </div>
      </div>
    );
  };

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="delay"
      title="Delay"
      inputs={inputs}
      outputs={outputs}
      backgroundColor="#cffafe"
      borderColor="#0891b2"
      children={renderContent}
    />
  );
};

// 5. Conditional Node - Routes data based on conditions
export const ConditionalNode = ({ id, data }) => {
  const inputs = [
    { id: 'input', label: 'Input', color: '#be185d' },
    { id: 'condition', label: 'Condition', color: '#7c3aed' }
  ];

  const outputs = [
    { id: 'true', label: 'True', color: '#059669' },
    { id: 'false', label: 'False', color: '#dc2626' }
  ];

  const renderContent = (nodeData, updateNodeData) => {
    const operator = nodeData.operator || 'equals';
    
    return (
      <div>
        <label style={{ display: 'block', fontSize: '12px', fontWeight: '500', color: '#6b7280', marginBottom: '4px' }}>
          Operator:
        </label>
        <select 
          value={operator} 
          onChange={(e) => updateNodeData('operator', e.target.value)}
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '12px' }}
        >
          <option value="equals">Equals (==)</option>
          <option value="not_equals">Not Equals (!=)</option>
          <option value="greater">Greater Than (&gt;)</option>
          <option value="less">Less Than (&lt;)</option>
          <option value="contains">Contains</option>
        </select>
      </div>
    );
  };

  return (
    <BaseNode
      id={id}
      data={data}
      nodeType="conditional"
      title="Conditional"
      inputs={inputs}
      outputs={outputs}
      backgroundColor="#fce7f3"
      borderColor="#be185d"
      children={renderContent}
    />
  );
};