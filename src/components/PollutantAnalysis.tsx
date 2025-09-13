import { useState, useEffect } from 'react';
import type { FC } from 'react';
import { fetchPollutants, analyzePollutant } from '../services/api';
import type { PollutantAnalysis as PollutantAnalysisType } from '../services/api';

interface PollutantData {
  name: string;
  analysis: PollutantAnalysisType | null;
  loading: boolean;
  error: string | null;
}

const PollutantAnalysis: FC = () => {
  const [pollutants, setPollutants] = useState<PollutantData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAllPollutants = async () => {
      try {
        setLoading(true);
        const pollutantNames = await fetchPollutants();
        
        // Initialize state for all pollutants
        const initialPollutants = pollutantNames.map(name => ({
          name,
          analysis: null,
          loading: true,
          error: null
        }));
        
        setPollutants(initialPollutants);
        
        // Load analysis for each pollutant
        const updatedPollutants = await Promise.all(
          initialPollutants.map(async (pollutant) => {
            try {
              const analysis = await analyzePollutant(pollutant.name);
              return { ...pollutant, analysis, loading: false, error: null };
            } catch (err) {
              console.error(`Error loading analysis for ${pollutant.name}:`, err);
              return { ...pollutant, loading: false, error: 'Failed to load analysis' };
            }
          })
        );
        
        setPollutants(updatedPollutants);
      } catch (err) {
        setError('Failed to load pollutants data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadAllPollutants();
  }, []);

  if (loading) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading air quality data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Air Quality Analysis</h1>
      
      <div className="space-y-8">
        {pollutants.map((pollutant) => (
          <div key={pollutant.name} className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">{pollutant.name} Analysis</h2>
            
            {pollutant.loading ? (
              <div className="text-center py-4">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
              </div>
            ) : pollutant.error ? (
              <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-2 rounded">
                {pollutant.error}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-3">Statistics</h3>
                  <div className="space-y-2 bg-gray-50 p-4 rounded">
                    <p><span className="font-medium">Mean:</span> {pollutant.analysis?.statistics.mean?.toFixed(2) || 'N/A'}</p>
                    <p><span className="font-medium">Median:</span> {pollutant.analysis?.statistics.median?.toFixed(2) || 'N/A'}</p>
                    <p><span className="font-medium">Min:</span> {pollutant.analysis?.statistics.min?.toFixed(2) || 'N/A'}</p>
                    <p><span className="font-medium">Max:</span> {pollutant.analysis?.statistics.max?.toFixed(2) || 'N/A'}</p>
                    <p><span className="font-medium">Std Dev:</span> {pollutant.analysis?.statistics.std?.toFixed(2) || 'N/A'}</p>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-3">Trend</h3>
                  <div className="bg-gray-50 p-4 rounded flex justify-center">
                    {pollutant.analysis?.plot ? (
                      <img 
                        src={pollutant.analysis.plot} 
                        alt={`${pollutant.name} levels over time`} 
                        className="max-w-full h-auto"
                      />
                    ) : (
                      <div className="text-gray-500">No trend data available</div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PollutantAnalysis;
