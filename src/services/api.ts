const API_BASE_URL = 'http://localhost:8000/api';

export interface PollutantStats {
  mean: number;
  median: number;
  min: number;
  max: number;
  std: number;
}

export interface PollutantAnalysis {
  pollutant: string;
  statistics: PollutantStats;
  plot: string; // Base64 encoded image
}

export const fetchPollutants = async (): Promise<string[]> => {
  const response = await fetch(`${API_BASE_URL}/pollutants`);
  if (!response.ok) {
    throw new Error('Failed to fetch pollutants');
  }
  const data = await response.json();
  return data.pollutants;
};

export const analyzePollutant = async (pollutant: string): Promise<PollutantAnalysis> => {
  const response = await fetch(`${API_BASE_URL}/analyze/${encodeURIComponent(pollutant)}`);
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to analyze pollutant');
  }
  return response.json();
};
