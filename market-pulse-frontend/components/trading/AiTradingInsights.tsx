
import React, { useState, useCallback } from 'react';
import type { Asset } from '../../types';
import { getTradingAnalysis } from '../../services/geminiService';
import { SparklesIcon } from '../shared/icons/Icons';
import { Spinner } from '../shared/Spinner';

interface AiTradingInsightsProps {
  asset: Asset;
}

const AiTradingInsights: React.FC<AiTradingInsightsProps> = ({ asset }) => {
  const [insights, setInsights] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGetInsights = useCallback(async () => {
    setIsLoading(true);
    setInsights('');
    const result = await getTradingAnalysis(asset);
    setInsights(result);
    setIsLoading(false);
  }, [asset]);

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg h-full flex flex-col">
      <h3 className="text-xl font-bold text-gray-100 mb-4 flex items-center">
        <SparklesIcon className="h-6 w-6 mr-2 text-indigo-400" />
        AI Assistant
      </h3>
      <div className="flex-grow bg-gray-900/50 rounded-md p-4 mb-4 min-h-[200px] overflow-y-auto">
        {isLoading ? (
          <div className="flex justify-center items-center h-full">
            <Spinner />
          </div>
        ) : (
          <p className="text-gray-300 whitespace-pre-wrap text-sm">
            {insights || `Click "Generate Analysis" to get AI-powered insights for ${asset.name}.`}
          </p>
        )}
      </div>
      <button
        onClick={handleGetInsights}
        disabled={isLoading}
        className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
      >
        {isLoading ? 'Generating...' : 'Generate Analysis'}
      </button>
    </div>
  );
};

export default AiTradingInsights;
