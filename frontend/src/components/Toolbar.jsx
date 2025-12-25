import React from 'react';
import { DraggableNode } from './DraggableNode.jsx';
import { useStore } from '../store.js';

export const PipelineToolbar = () => {
  const { 
    nodes, 
    edges, 
    clearCanvas, 
    clearAllEdges, 
    getPipelineStats,
    lastSaved,
    autoSaveEnabled,
    toggleAutoSave,
    manualSave,
    exportPipeline,
    importPipeline,
    resetPipeline
  } = useStore();

  const stats = getPipelineStats();

  const formatLastSaved = (timestamp) => {
    if (!timestamp) return 'Never';
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return date.toLocaleDateString();
  };

 
  const handleExport = () => {
    const data = exportPipeline();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vectorshift-pipeline-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };


  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (importPipeline(data)) {
          alert('Pipeline imported successfully!');
        } else {
          alert('Failed to import pipeline. Please check the file format.');
        }
      } catch (error) {
        alert('Invalid JSON file. Please select a valid pipeline export.');
      }
    };
    reader.readAsText(file);
    event.target.value = ''; 
  };

  const toolbarStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    borderRadius: '0 0 16px 16px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    marginBottom: '20px'
  };

  const titleStyle = {
    color: '#ffffff',
    fontSize: '24px',
    fontWeight: '700',
    marginBottom: '16px',
    textAlign: 'center',
    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
  };

  const sectionStyle = {
    marginBottom: '16px'
  };

  const sectionTitleStyle = {
    color: '#e5e7eb',
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  };

  const nodeGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
    gap: '12px',
    marginBottom: '16px'
  };

  const controlsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '12px',
    marginBottom: '16px'
  };

  const statsStyle = {
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '8px',
    padding: '12px',
    color: '#ffffff',
    fontSize: '14px'
  };

  const buttonStyle = {
    padding: '8px 16px',
    borderRadius: '8px',
    border: 'none',
    fontWeight: '600',
    fontSize: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  };

  const clearButtonStyle = {
    ...buttonStyle,
    background: '#dc2626',
    color: 'white'
  };

  const clearEdgesButtonStyle = {
    ...buttonStyle,
    background: '#f59e0b',
    color: 'white'
  };

  const handleClearCanvas = () => {
    if (nodes.length > 0 && window.confirm('Are you sure you want to delete all nodes and edges?')) {
      clearCanvas();
    }
  };

  const handleClearEdges = () => {
    if (edges.length > 0 && window.confirm('Are you sure you want to delete all edges?')) {
      clearAllEdges();
    }
  };

  return (
    <div style={toolbarStyle}>
      <h1 style={titleStyle}>🚀 VectorShift Pipeline Builder</h1>
      
      {/* Pipeline Statistics */}
      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>📊 Pipeline Statistics</div>
        <div style={statsStyle}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '8px', marginBottom: '8px' }}>
            <div>📦 Nodes: {stats.nodeCount}</div>
            <div>🔗 Edges: {stats.edgeCount}</div>
            <div>🎯 Input: {stats.nodeTypes.customInput || 0}</div>
            <div>🤖 LLM: {stats.nodeTypes.llm || 0}</div>
            <div>📝 Text: {stats.nodeTypes.text || 0}</div>
            <div>📤 Output: {stats.nodeTypes.customOutput || 0}</div>
          </div>
          <div style={{ 
            borderTop: '1px solid rgba(255,255,255,0.2)', 
            paddingTop: '8px',
            fontSize: '11px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>💾 Last saved: {formatLastSaved(lastSaved)}</span>
            <span style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '4px',
              color: autoSaveEnabled ? '#10b981' : '#f59e0b'
            }}>
              {autoSaveEnabled ? '🟢' : '🟡'} Auto-save: {autoSaveEnabled ? 'ON' : 'OFF'}
            </span>
          </div>
        </div>
      </div>

      {/* Draggable Nodes */}
      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>🎨 Drag & Drop Nodes</div>
        <div style={nodeGridStyle}>
          <DraggableNode type='customInput' label='Input' color='#10b981' />
          <DraggableNode type='llm' label='LLM' color='#f59e0b' />
          <DraggableNode type='text' label='Text' color='#8b5cf6' />
          <DraggableNode type='customOutput' label='Output' color='#dc2626' />
        </div>
      </div>

      {/* Control Buttons */}
      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>🛠️ Pipeline Controls</div>
        <div style={controlsGridStyle}>
          <button
            style={{...buttonStyle, background: '#10b981', color: 'white'}}
            onClick={manualSave}
            title="Manually save current state"
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            💾 Save Now
          </button>
          <button
            style={{...buttonStyle, background: autoSaveEnabled ? '#f59e0b' : '#10b981', color: 'white'}}
            onClick={toggleAutoSave}
            title={`Turn auto-save ${autoSaveEnabled ? 'OFF' : 'ON'}`}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            {autoSaveEnabled ? '🔴 Auto-Save OFF' : '🟢 Auto-Save ON'}
          </button>
          <button
            style={{...buttonStyle, background: '#3b82f6', color: 'white'}}
            onClick={handleExport}
            disabled={nodes.length === 0}
            title="Export pipeline to JSON file"
            onMouseEnter={(e) => {
              if (!e.target.disabled) {
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            📥 Export
          </button>
          <label style={{...buttonStyle, background: '#8b5cf6', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            📤 Import
            <input
              type="file"
              accept=".json"
              onChange={handleImport}
              style={{ display: 'none' }}
            />
          </label>
          <button
            style={clearEdgesButtonStyle}
            onClick={handleClearEdges}
            disabled={edges.length === 0}
            onMouseEnter={(e) => {
              if (!e.target.disabled) {
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            🗑️ Clear Edges
          </button>
          <button
            style={clearButtonStyle}
            onClick={handleClearCanvas}
            disabled={nodes.length === 0}
            onMouseEnter={(e) => {
              if (!e.target.disabled) {
                e.target.style.transform = 'translateY(-1px)';
                e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            💥 Clear All
          </button>
        </div>
      </div>

      {/* Instructions */}
      <div style={sectionStyle}>
        <div style={sectionTitleStyle}>💡 Instructions</div>
        <div style={{...statsStyle, fontSize: '12px', lineHeight: '1.4'}}>
          <div>• <strong>Auto-save</strong> is enabled - your work saves automatically!</div>
          <div>• <strong>Drag nodes</strong> from above onto the canvas</div>
          <div>• <strong>Connect nodes</strong> by dragging from output to input handles</div>
          <div>• <strong>Delete nodes</strong> by hovering and clicking the × button</div>
          <div>• <strong>Delete individual edges</strong>:</div>
          <div style={{marginLeft: '16px'}}>
            ◦ <strong>Right-click</strong> on any edge for delete menu<br/>
            ◦ <strong>Double-click</strong> on any edge for quick delete<br/>
            ◦ <strong>Select + Delete key</strong> for multiple edges
          </div>
          <div>• <strong>Export/Import</strong> pipelines as JSON files</div>
          <div>• <strong>Create cycles</strong> to test DAG validation</div>
          <div>• <strong>Your work persists</strong> across browser sessions!</div>
        </div>
      </div>
    </div>
  );
};