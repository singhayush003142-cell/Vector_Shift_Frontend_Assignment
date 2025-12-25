

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
from collections import defaultdict, deque
from typing import Dict, List, Any

app = FastAPI(title="VectorShift Pipeline API", version="1.0.0")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PipelineRequest(BaseModel):
    pipeline: str

def is_dag(nodes: List[Dict], edges: List[Dict]) -> bool:
    """
    Check if the given nodes and edges form a Directed Acyclic Graph (DAG)
    using Kahn's algorithm (topological sort)
    """
    if not nodes:
        return True
    
    
    graph = defaultdict(list)
    in_degree = defaultdict(int)
    
    
    node_ids = {node['id'] for node in nodes}
    for node_id in node_ids:
        in_degree[node_id] = 0
    
    
    for edge in edges:
        source = edge['source']
        target = edge['target']
        
        
        if source in node_ids and target in node_ids:
            graph[source].append(target)
            in_degree[target] += 1
    
    
    queue = deque([node for node in node_ids if in_degree[node] == 0])
    processed_count = 0
    
    while queue:
        current = queue.popleft()
        processed_count += 1
        
        
        for neighbor in graph[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    return processed_count == len(node_ids)

@app.get('/')
def read_root():
    """Health check endpoint"""
    return {'status': 'healthy', 'message': 'VectorShift Pipeline API is running'}

@app.post('/pipelines/parse')
def parse_pipeline(request: PipelineRequest):
    """
    Parse pipeline and return analysis including DAG validation
    """
    try:
        # Parse the pipeline JSON
        pipeline_data = json.loads(request.pipeline)
        
        # Extract nodes and edges
        nodes = pipeline_data.get('nodes', [])
        edges = pipeline_data.get('edges', [])
        
        # Calculate metrics
        num_nodes = len(nodes)
        num_edges = len(edges)
        
        # Check if it's a DAG
        is_valid_dag = is_dag(nodes, edges)
        
        # Return analysis
        return {
            'num_nodes': num_nodes,
            'num_edges': num_edges,
            'is_dag': is_valid_dag,
            'status': 'success',
            'message': 'Pipeline parsed successfully'
        }
        
    except json.JSONDecodeError as e:
        raise HTTPException(
            status_code=400, 
            detail=f"Invalid JSON format: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500, 
            detail=f"Error processing pipeline: {str(e)}"
        )

@app.get('/pipelines/validate/{pipeline_id}')
def validate_pipeline(pipeline_id: str):
    """
    Additional endpoint for pipeline validation (future use)
    """
    return {
        'pipeline_id': pipeline_id,
        'status': 'validation endpoint ready',
        'message': 'This endpoint can be extended for specific pipeline validation'
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)