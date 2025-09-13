# Air Quality Analysis Backend

This is the backend service for the Air Quality Analysis application. It provides API endpoints to analyze air quality data and generate visualizations.

## Setup

1. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. Install the required packages:
   ```bash
   pip install -r requirements.txt
   ```

## Running the Backend

1. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```

2. The API will be available at `http://localhost:8000`

3. Access the API documentation at `http://localhost:8000/docs`

## API Endpoints

- `GET /api/pollutants` - Get a list of available pollutants
- `GET /api/analyze/{pollutant}` - Get analysis and visualization for a specific pollutant

## Development

- The main application code is in `main.py`
- All dependencies are listed in `requirements.txt`

## Environment Variables

Create a `.env` file in the backend directory for environment-specific configurations.
