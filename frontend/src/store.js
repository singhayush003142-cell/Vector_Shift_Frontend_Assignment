

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
} from 'reactflow';


const initialState = {
    nodes: [],
    edges: [],
    nodeIDs: {},
    lastSaved: null,
    autoSaveEnabled: true
};

export const useStore = create(
    persist(
        (set, get) => ({
            ...initialState,
            
            getNodeID: (type) => {
                const newIDs = {...get().nodeIDs};
                if (newIDs[type] === undefined) {
                    newIDs[type] = 0;
                }
                newIDs[type] += 1;
                const updatedState = {nodeIDs: newIDs, lastSaved: new Date().toISOString()};
                set(updatedState);
                return `${type}-${newIDs[type]}`;
            },
            
            addNode: (node) => {
                set({
                    nodes: [...get().nodes, node],
                    lastSaved: new Date().toISOString()
                });
            },

            // Delete a specific node and its connected edges
            deleteNode: (nodeId) => {
                set({
                    nodes: get().nodes.filter(node => node.id !== nodeId),
                    edges: get().edges.filter(edge => 
                        edge.source !== nodeId && edge.target !== nodeId
                    ),
                    lastSaved: new Date().toISOString()
                });
            },

            // Delete all nodes and edges (clear canvas)
            clearCanvas: () => {
                set({
                    nodes: [],
                    edges: [],
                    nodeIDs: {},
                    lastSaved: new Date().toISOString()
                });
            },

            // Delete a specific edge
            deleteEdge: (edgeId) => {
                set({
                    edges: get().edges.filter(edge => edge.id !== edgeId),
                    lastSaved: new Date().toISOString()
                });
            },

            // Delete all edges (keep nodes)
            clearAllEdges: () => {
                set({
                    edges: [],
                    lastSaved: new Date().toISOString()
                });
            },
            
            onNodesChange: (changes) => {
                set({
                    nodes: applyNodeChanges(changes, get().nodes),
                    lastSaved: new Date().toISOString()
                });
            },
            
            onEdgesChange: (changes) => {
                set({
                    edges: applyEdgeChanges(changes, get().edges),
                    lastSaved: new Date().toISOString()
                });
            },
            
            
            onConnect: (connection) => {
                
                const newEdge = {
                    ...connection, 
                    type: 'smoothstep', 
                    animated: true, 
                    markerEnd: {
                        type: MarkerType.Arrow, 
                        height: '20px', 
                        width: '20px'
                    },
                    style: { 
                        strokeWidth: 2,
                        stroke: '#6366f1'
                    }
                };
                
                set({
                    edges: addEdge(newEdge, get().edges),
                    lastSaved: new Date().toISOString()
                });
            },
            
            updateNodeField: (nodeId, fieldName, fieldValue) => {
                set({
                    nodes: get().nodes.map((node) => {
                        if (node.id === nodeId) {
                            node.data = { ...node.data, [fieldName]: fieldValue };
                        }
                        return node;
                    }),
                    lastSaved: new Date().toISOString()
                });
            },

    
            getPipelineStats: () => {
                const { nodes, edges } = get();
                return {
                    nodeCount: nodes.length,
                    edgeCount: edges.length,
                    nodeTypes: nodes.reduce((acc, node) => {
                        acc[node.type] = (acc[node.type] || 0) + 1;
                        return acc;
                    }, {})
                };
            },

            importPipeline: (pipelineData) => {
                try {
                    const { nodes, edges, nodeIDs } = pipelineData;
                    set({
                        nodes: nodes || [],
                        edges: edges || [],
                        nodeIDs: nodeIDs || {},
                        lastSaved: new Date().toISOString()
                    });
                    return true;
                } catch (error) {
                    console.error('Failed to import pipeline:', error);
                    return false;
                }
            },

          
            exportPipeline: () => {
                const { nodes, edges, nodeIDs, lastSaved } = get();
                return {
                    nodes,
                    edges,
                    nodeIDs,
                    lastSaved,
                    exportedAt: new Date().toISOString(),
                    version: '1.0'
                };
            },
 
            resetPipeline: () => {
                set({
                    ...initialState,
                    lastSaved: new Date().toISOString()
                });
            },

           
            toggleAutoSave: () => {
                set({
                    autoSaveEnabled: !get().autoSaveEnabled,
                    lastSaved: new Date().toISOString()
                });
            },

            
            manualSave: () => {
                set({
                    lastSaved: new Date().toISOString()
                });
                return get().lastSaved;
            }
        }),
        {
            name: 'vectorshift-pipeline-storage', 
            storage: createJSONStorage(() => localStorage), 
            partialize: (state) => ({ 
                
                nodes: state.nodes,
                edges: state.edges,
                nodeIDs: state.nodeIDs,
                lastSaved: state.lastSaved,
                autoSaveEnabled: state.autoSaveEnabled
            }),
       
            onRehydrateStorage: (state) => {
                console.log('🔄 Rehydrating pipeline from localStorage...');
                return (state, error) => {
                    if (error) {
                        console.error('❌ Failed to rehydrate pipeline:', error);
                    } else {
                        console.log('✅ Pipeline rehydrated successfully!', {
                            nodes: state?.nodes?.length || 0,
                            edges: state?.edges?.length || 0,
                            lastSaved: state?.lastSaved
                        });
                    }
                };
            },
          
            version: 1,
            migrate: (persistedState, version) => {
                console.log(`🔄 Migrating pipeline data from version ${version}`);
                return persistedState;
            }
        }
    )
);