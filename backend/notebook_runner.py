import nbformat
from nbconvert.preprocessors import ExecutePreprocessor
import tempfile
import os
import json
from typing import Dict, Any
import pandas as pd

def run_notebook_analysis(notebook_path: str, parameters: Dict[str, Any] = None) -> Dict[str, Any]:
    """
    Execute a notebook and return its outputs.
    
    Args:
        notebook_path: Path to the notebook file
        parameters: Dictionary of parameters to pass to the notebook
        
    Returns:
        Dictionary containing the notebook outputs
    """
    # Load the notebook
    with open(notebook_path, 'r', encoding='utf-8') as f:
        nb = nbformat.read(f, as_version=4)
    
    # Add parameters cell if provided
    if parameters:
        param_cell = nbformat.v4.new_code_cell(
            source='\n'.join([f'{k} = {repr(v)}' for k, v in parameters.items()])
        )
        nb.cells.insert(0, param_cell)
    
    # Execute the notebook
    ep = ExecutePreprocessor(timeout=600, kernel_name='python3')
    ep.preprocess(nb, {'metadata': {'path': os.path.dirname(notebook_path)}})
    
    # Extract outputs from the last cell
    outputs = {}
    for cell in nb.cells:
        if cell.cell_type == 'code' and 'outputs' in cell:
            for output in cell.outputs:
                if output.output_type == 'execute_result' and 'data' in output:
                    if 'text/plain' in output.data:
                        outputs['text'] = output.data['text/plain']
                    if 'image/png' in output.data:
                        outputs['image'] = output.data['image/png']
                    if 'application/json' in output.data:
                        outputs['data'] = json.loads(output.data['application/json'])
    
    return outputs
