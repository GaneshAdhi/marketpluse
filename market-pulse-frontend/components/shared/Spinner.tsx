import React from 'react';
import { SparklesIcon } from './icons/Icons';

export const Spinner: React.FC = () => {
  return (
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-400"></div>
  );
};

export const FullScreenSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-gray-200">
      <div className="relative flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-indigo-500"></div>
        <div className="absolute">
          <SparklesIcon className="h-16 w-16 text-indigo-400" />
        </div>
      </div>
      <p className="mt-6 text-lg font-semibold">Initializing MarketPulse...</p>
    </div>
  );
};