import React, { useState, useRef, useCallback, useEffect } from 'react'
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow'
import { useStore } from './store.js'
import { PipelineToolbar } from './components/Toolbar.jsx'
import { InputNode, OutputNode, LLMNode, TextNode } from './nodes/NodeComponents.jsx'
import './App.css'
import 'reactflow/dist/style.css'
import { BaseNode } from './nodes/BaseNode.jsx'

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
}

const gridSize = 20
const proOptions = { hideAttribution: true }

function App() {
  const reactFlowWrapper = useRef(null)
  const [reactFlowInstance, setReactFlowInstance] = useState(null)
  const [showRecoveryMessage, setShowRecoveryMessage] = useState(false)
  
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    deleteEdge,
    getPipelineStats,
    lastSaved
  } = useStore()

  // Check for recovered data on app load
  useEffect(() => {
    if (nodes.length > 0 && lastSaved) {
      setShowRecoveryMessage(true);
      const timer = setTimeout(() => {
        setShowRecoveryMessage(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []); // Empty dependency array - only run once on mount

  // Recovery notification component
  const RecoveryNotification = () => {
    if (!showRecoveryMessage) return null;

    return (
      <div style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        color: 'white',
        padding: '16px 20px',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        zIndex: 1000,
        maxWidth: '320px',
        animation: 'slideIn 0.3s ease-out'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <span style={{ fontSize: '18px' }}>🔄</span>
          <strong>Pipeline Recovered!</strong>
        </div>
        <div style={{ fontSize: '14px', opacity: 0.9 }}>
          Your previous work was automatically restored.
          <br />
          <small>Last saved: {new Date(lastSaved).toLocaleString()}</small>
        </div>
        <button
          onClick={() => setShowRecoveryMessage(false)}
          style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            background: 'none',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            fontSize: '16px',
            opacity: 0.7
          }}
        >
          ×
        </button>
      </div>
    );
  };

  // Enhanced Submit Button Component
  const SubmitButton = () => {
    const stats = getPipelineStats();

    const handleSubmit = async () => {
      if (nodes.length === 0) {
        alert('⚠️ Please add some nodes to your pipeline before submitting!');
        return;
      }

      try {
        const pipelineData = {
          nodes: nodes.map(node => ({
            id: node.id,
            type: node.type,
            position: node.position,
            data: node.data
          })),
          edges: edges.map(edge => ({
            id: edge.id,
            source: edge.source,
            target: edge.target,
            sourceHandle: edge.sourceHandle,
            targetHandle: edge.targetHandle
          }))
        }

        console.log('📤 Submitting pipeline:', pipelineData);

        const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ pipeline: JSON.stringify(pipelineData) }),
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const result = await response.json()
        
        const alertMessage = `
🔍 Pipeline Analysis Results
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 Structure Analysis:
   • Total Nodes: ${result.num_nodes}
   • Total Edges: ${result.num_edges}
   • Input Nodes: ${stats.nodeTypes.customInput || 0}
   • LLM Nodes: ${stats.nodeTypes.llm || 0}
   • Text Nodes: ${stats.nodeTypes.text || 0}
   • Output Nodes: ${stats.nodeTypes.customOutput || 0}

${result.is_dag ? '✅' : '❌'} DAG Validation: ${result.is_dag ? 'VALID' : 'INVALID'}

${result.is_dag 
  ? '🎉 Excellent! Your pipeline is a valid Directed Acyclic Graph.\n   ✓ No cycles detected\n   ✓ Ready for execution\n   ✓ Data flow is unidirectional' 
  : '⚠️  Warning: Your pipeline contains cycles!\n   ✗ Circular dependencies detected\n   ✗ May cause infinite loops\n   ✗ Needs restructuring before execution'
}

💡 ${result.is_dag 
  ? 'Try adding more complex flows or test cycle detection by connecting an output back to an earlier input.' 
  : 'Remove cycles by breaking circular connections to create a valid DAG.'
}
        `

        alert(alertMessage)

      } catch (error) {
        console.error('❌ Error submitting pipeline:', error)
        alert(`❌ Backend Connection Error: ${error.message}

Troubleshooting:
• Make sure backend is running: python -m uvicorn main:app --reload
• Check backend URL: http://127.0.0.1:8000
• Verify CORS settings in backend
• Check browser console for more details`)
      }
    }

    const buttonStyle = {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#ffffff',
      border: 'none',
      borderRadius: '12px',
      padding: '16px 32px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: nodes.length === 0 ? 'not-allowed' : 'pointer',
      opacity: nodes.length === 0 ? 0.6 : 1,
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.2s ease',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }

    const containerStyle = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      flexDirection: 'column',
      gap: '12px'
    }
    console.log("input nodes", stats.nodeCount.customInput)
    return (
      <div style={containerStyle}>
        <button 
          onClick={handleSubmit}
          style={buttonStyle}
          disabled={nodes.length === 0}
          onMouseEnter={(e) => {
            if (!e.target.disabled) {
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}
        >
          🚀 Analyze Pipeline
        </button>
      
        
        {stats.nodeCount > 0 && (
          <div style={{
            fontSize: '14px',
            color: '#6b7280',
            textAlign: 'center',
            background: 'rgba(255,255,255,0.8)',
            padding: '8px 16px',
            borderRadius: '8px'
          }}>
            Ready to analyze: {stats.nodeTypes.customInput} Input nodes, {stats.nodeTypes.customOutput} Output Node, 
          </div>
        )}
      </div>
    )
  }

  // Pipeline UI Component
  const getInitNodeData = (nodeID, type) => {
    return { id: nodeID, nodeType: type }
  }

  const onDrop = useCallback(
    (event) => {
      event.preventDefault()

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect()
      if (event?.dataTransfer?.getData('application/reactflow')) {
        const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'))
        const type = appData?.nodeType

        if (typeof type === 'undefined' || !type) {
          return
        }

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        })

        const nodeID = getNodeID(type)
        const newNode = {
          id: nodeID,
          type,
          position,
          data: getInitNodeData(nodeID, type),
        }

        addNode(newNode)
      }
    },
    [reactFlowInstance, getNodeID, addNode]
  )

  const onDragOver = useCallback((event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  // Enhanced edge deletion handlers
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Delete' || event.key === 'Backspace') {
        // Find selected edges and delete them
        const selectedEdges = edges.filter(edge => edge.selected);
        selectedEdges.forEach(edge => {
          deleteEdge(edge.id);
        });
        
        if (selectedEdges.length > 0) {
          console.log(`🗑️ Deleted ${selectedEdges.length} selected edge(s)`);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [edges, deleteEdge]);

  // Handle edge click events for individual deletion
  const onEdgeClick = useCallback((event, edge) => {
    console.log('🔗 Edge clicked:', edge.id);
  }, []);

  // Handle edge double-click for quick deletion
  const onEdgeDoubleClick = useCallback((event, edge) => {
    event.stopPropagation();
    if (window.confirm(`Delete edge from ${edge.source} to ${edge.target}?`)) {
      deleteEdge(edge.id);
      console.log(`🗑️ Deleted edge: ${edge.id}`);
    }
  }, [deleteEdge]);

  // Handle edge context menu (right-click) for deletion
  const onEdgeContextMenu = useCallback((event, edge) => {
    event.preventDefault();
    event.stopPropagation();
    
    const confirmDelete = window.confirm(`
🗑️ Delete Edge?

From: ${edge.source}
To: ${edge.target}

Click OK to delete this connection.
    `);
    
    if (confirmDelete) {
      deleteEdge(edge.id);
      console.log(`🗑️ Deleted edge via context menu: ${edge.id}`);
    }
  }, [deleteEdge]);

  const containerStyle = {
    width: '100%',
    height: '70vh',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    borderRadius: '16px',
    margin: '0 20px',
    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  }

  return (
    <>
      <RecoveryNotification />
      <PipelineToolbar />
      
      <div ref={reactFlowWrapper} style={containerStyle}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          proOptions={proOptions}
          snapGrid={[gridSize, gridSize]}
          connectionLineType='smoothstep'
          defaultEdgeOptions={{
            type: 'smoothstep',
            animated: true,
            style: { 
              strokeWidth: 2, 
              stroke: '#6366f1',
              cursor: 'pointer'
            }
          }}
          // Allow any connections - no validation
          isValidConnection={() => true}
          // Enable edge interaction
          edgesUpdatable={true}
          edgesFocusable={true}
          // Node selection settings
          nodesConnectable={true}
          nodesDraggable={true}
          nodesUpdatable={true}
          nodesFocusable={true}
          // Edge event handlers
          onEdgeClick={onEdgeClick}
          onEdgeDoubleClick={onEdgeDoubleClick}
          onEdgeContextMenu={onEdgeContextMenu}
          // Disable zooming and panning behavior
          panOnScroll={false}
          selectionOnDrag={false}
          panOnDrag={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          preventScrolling={true}
        >
          <Background 
            color="#cbd5e1" 
            gap={gridSize} 
            style={{ opacity: 0.4 }}
          />
          <Controls 
            style={{
              button: {
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }
            }}
          />
          <MiniMap 
            style={{
              backgroundColor: '#ffffff',
              border: '2px solid #e5e7eb',
              borderRadius: '8px'
            }}
            maskColor="rgba(0, 0, 0, 0.1)"
            nodeColor={(node) => {
              switch (node.type) {
                case 'customInput': return '#10b981';
                case 'llm': return '#f59e0b';
                case 'text': return '#8b5cf6';
                case 'customOutput': return '#dc2626';
                default: return '#6b7280';
              }
            }}
          />
        </ReactFlow>
      </div>

      <SubmitButton />
    </>
  )
}

export default App