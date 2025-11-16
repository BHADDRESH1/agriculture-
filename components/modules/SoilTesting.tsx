
import React, { useEffect, useState } from 'react';
import { fetchSoilTestResult, fetchAdvancedSoilAnalysis } from '../../services/geminiService';
import { SoilTestResult, AdvancedSoilTestResult } from '../../types';
import { Icons } from '../icons';

const LoadingSpinner: React.FC<{ message?: string }> = ({ message = "Loading..." }) => (
  <div className="flex flex-col justify-center items-center h-96">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
    <p className="mt-4 text-text-secondary">{message}</p>
  </div>
);

const MetricCard: React.FC<{ label: string; value: string | number; unit: string }> = ({ label, value, unit }) => (
  <div className="bg-surface p-4 rounded-lg shadow-md text-center">
    <p className="text-sm text-text-secondary">{label}</p>
    <p className="text-3xl font-bold text-primary mt-2">{value}</p>
    <p className="text-sm text-text-secondary">{unit}</p>
  </div>
);

const SoilTesting: React.FC = () => {
  const [result, setResult] = useState<SoilTestResult | null>(null);
  const [loading, setLoading] = useState(true);
  
  // State for advanced analysis
  const [advancedQuery, setAdvancedQuery] = useState('');
  const [advancedResult, setAdvancedResult] = useState<AdvancedSoilTestResult | null>(null);
  const [isThinking, setIsThinking] = useState(false);

  useEffect(() => {
    const loadResult = async () => {
      setLoading(true);
      const data = await fetchSoilTestResult();
      setResult(data);
      setLoading(false);
    };
    loadResult();
  }, []);
  
  const handleAdvancedAnalysis = async () => {
    if (!advancedQuery.trim()) {
        alert("Please enter a query for the advanced analysis.");
        return;
    }
    setIsThinking(true);
    setAdvancedResult(null);
    const data = await fetchAdvancedSoilAnalysis(advancedQuery);
    setAdvancedResult(data);
    // Also update the basic result if the advanced one provides new metrics
    if (data) {
        setResult(data);
    }
    setIsThinking(false);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
            <Icons.SoilTest className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-text-primary ml-3">Soil Testing</h1>
        </div>
        <button className="bg-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors duration-300">
            Request New Test
        </button>
      </div>

      {loading ? (
        <LoadingSpinner message="Fetching initial soil report..." />
      ) : result ? (
        <div className="space-y-6">
          {/* Basic results are always shown */}
          <div className="bg-surface p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-text-primary mb-4">Standard Soil Report</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard label="pH Level" value={result.ph.toFixed(1)} unit="Acidity/Alkalinity" />
              <MetricCard label="Nitrogen (N)" value={result.nitrogen.toFixed(0)} unit="kg/hectare" />
              <MetricCard label="Phosphorus (P)" value={result.phosphorus.toFixed(0)} unit="kg/hectare" />
              <MetricCard label="Potassium (K)" value={result.potassium.toFixed(0)} unit="kg/hectare" />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="bg-background p-4 rounded-lg">
                  <h3 className="font-bold text-text-primary mb-2">Recommendations</h3>
                  <p className="text-text-secondary text-sm">{result.recommendation}</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <h3 className="font-bold text-text-primary mb-2">Suitable Crops</h3>
                  <ul className="list-disc list-inside space-y-1 text-text-secondary text-sm">
                    {result.suitableCrops.map(crop => <li key={crop}>{crop}</li>)}
                  </ul>
                </div>
              </div>
          </div>
          
          {/* Advanced Analysis Section */}
          <div className="bg-surface p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
                <Icons.Advanced className="h-6 w-6 text-primary mr-2" />
                <h2 className="text-xl font-bold text-text-primary">Advanced Analysis (Powered by Gemini 2.5 Pro)</h2>
            </div>
            <p className="text-text-secondary mb-4">For complex questions, use our advanced AI. Describe your farm's conditions, challenges, and goals for a comprehensive, strategic plan.</p>
            <textarea
                value={advancedQuery}
                onChange={(e) => setAdvancedQuery(e.target.value)}
                placeholder="e.g., 'My farm has high clay content in a low-rainfall area. What are long-term strategies for improving fertility and what high-value, drought-resistant crops should I consider for a 5-year rotation plan?'"
                className="w-full h-24 p-2 border rounded-md text-sm"
            />
            <button
                onClick={handleAdvancedAnalysis}
                disabled={isThinking}
                className="mt-4 w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors duration-300 disabled:bg-gray-400 flex items-center justify-center"
            >
                {isThinking ? (
                    <>
                        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-3"></div>
                        Thinking...
                    </>
                ) : (
                    "Get Advanced Analysis"
                )}
            </button>
          </div>

          {isThinking && (
            <LoadingSpinner message="Performing advanced analysis... The AI is thinking to give you the best recommendation." />
          )}

          {advancedResult && (
            <div className="space-y-6">
                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-text-primary mb-3">Detailed Analysis</h3>
                    <p className="text-text-secondary whitespace-pre-wrap">{advancedResult.detailedAnalysis}</p>
                </div>
                 <div className="bg-surface p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-text-primary mb-3">Long-Term Strategy</h3>
                    <p className="text-text-secondary whitespace-pre-wrap">{advancedResult.longTermStrategy}</p>
                </div>
                <div className="bg-surface p-6 rounded-lg shadow-md">
                    <h3 className="text-xl font-bold text-text-primary mb-3">Strategic Crop Recommendations</h3>
                    <div className="space-y-4">
                       {advancedResult.cropRecommendations.map((rec, index) => (
                           <div key={index} className="border-l-4 border-primary pl-4">
                               <h4 className="font-bold text-text-primary">{rec.crop}</h4>
                               <p className="text-text-secondary text-sm">{rec.reasoning}</p>
                           </div>
                       ))}
                    </div>
                </div>
            </div>
          )}

        </div>
      ) : (
        <p className="text-text-secondary text-center py-10">Could not fetch soil test results. Please try again later.</p>
      )}
    </div>
  );
};

export default SoilTesting;