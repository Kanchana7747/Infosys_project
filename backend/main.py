from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import io
import base64
from pathlib import Path
import uvicorn
from typing import Dict, List, Optional, Any
import json
import os
from notebook_runner import run_notebook_analysis

# Path to your notebook
NOTEBOOK_PATH = os.path.join(os.path.dirname(__file__), "..", "Project_EDA_Kanchana_M1.ipynb")

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

# In-memory storage for the data
data_store = {}

# Load and preprocess data from notebook
@app.on_event("startup")
async def load_data():
    try:
        # Load initial data from notebook
        print("Loading data from notebook...")
        # We'll load the actual data when needed for each pollutant
        print("Notebook data loader ready")
    except Exception as e:
        print(f"Error initializing data loader: {str(e)}")

# API endpoint to get list of available pollutants
@app.get("/api/pollutants")
async def get_pollutants():
    # These should match the column names in your notebook
    pollutants = ["PM2.5", "PM10", "NO", "NO2", "NOx", "NH3", "CO", "SO2", "O3", "Benzene", "Toluene", "Xylene"]
    return {"pollutants": pollutants}

# API endpoint to get analysis for a specific pollutant
@app.get("/api/analyze/{pollutant}")
async def analyze_pollutant(pollutant: str):
    try:
        # Run the notebook with the specified pollutant
        print(f"Analyzing {pollutant}...")
        
        # Execute the notebook with the pollutant as a parameter
        result = run_notebook_analysis(
            NOTEBOOK_PATH,
            parameters={
                'target_pollutant': pollutant,
                'analysis_type': 'trend'
            }
        )
        
        # Extract statistics and plot from notebook output
        stats = {
            'mean': result.get('mean', 0),
            'median': result.get('median', 0),
            'min': result.get('min', 0),
            'max': result.get('max', 0),
            'std': result.get('std', 0)
        }
        
        plot_data = result.get('plot', '')
        
        return {
            "pollutant": pollutant,
            "statistics": stats,
            "plot": f"data:image/png;base64,{plot_data}" if plot_data else ""
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Serve the frontend
@app.get("/")
async def serve_frontend():
    return FileResponse("../dist/index.html")

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
