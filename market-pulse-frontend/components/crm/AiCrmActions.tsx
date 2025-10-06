
import React, { useState, useCallback } from 'react';
import type { Contact } from '../../types';
import { draftCrmEmail } from '../../services/geminiService';
import { SparklesIcon } from '../shared/icons/Icons';
import { Spinner } from '../shared/Spinner';

interface AiCrmActionsProps {
  contact: Contact;
}

const AiCrmActions: React.FC<AiCrmActionsProps> = ({ contact }) => {
  const [goal, setGoal] = useState('');
  const [draft, setDraft] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleDraftEmail = useCallback(async () => {
    if (!goal) return;
    setIsLoading(true);
    setDraft('');
    const result = await draftCrmEmail(contact, goal);
    setDraft(result);
    setIsLoading(false);
  }, [contact, goal]);

  return (
    <div className="bg-gray-900/50 p-6 rounded-lg h-full flex flex-col border border-gray-700">
      <h3 className="text-xl font-bold text-gray-100 mb-4 flex items-center">
        <SparklesIcon className="h-6 w-6 mr-2 text-indigo-400" />
        AI Actions
      </h3>

      <div className="mb-4">
        <label htmlFor="goal" className="block text-sm font-medium text-gray-300 mb-2">
          Goal for follow-up email:
        </label>
        <input
          id="goal"
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g., Schedule a demo"
          className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-gray-200 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <button
        onClick={handleDraftEmail}
        disabled={isLoading || !goal}
        className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center mb-4"
      >
        {isLoading ? 'Drafting...' : 'Draft Email'}
      </button>

      <div className="flex-grow bg-gray-700 rounded-md p-4 min-h-[200px] overflow-y-auto">
        {isLoading ? (
          <div className="flex justify-center items-center h-full">
            <Spinner />
          </div>
        ) : (
          <textarea
            readOnly
            value={draft || 'AI-generated email draft will appear here.'}
            className="w-full h-full bg-transparent text-gray-300 border-none focus:ring-0 resize-none"
          />
        )}
      </div>
    </div>
  );
};

export default AiCrmActions;
