import React from 'react';
import { useAuth } from '../../context/AuthContext';

const SettingsView: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-100 mb-6 border-b border-gray-700 pb-4">Settings</h2>
      
      <div className="space-y-8">
        {/* Profile Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-200 mb-4">Profile</h3>
          <div className="bg-gray-700/50 rounded-lg p-4 space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-400">Name</label>
              <p className="text-gray-100">{user?.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-400">Email</label>
              <p className="text-gray-100">{user?.email}</p>
            </div>
            <button className="px-4 py-2 text-sm rounded-md font-semibold bg-indigo-600 text-white hover:bg-indigo-700 cursor-not-allowed opacity-50">
              Edit Profile (Disabled)
            </button>
          </div>
        </div>
        
        {/* Notifications Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-200 mb-4">Notifications</h3>
          <div className="bg-gray-700/50 rounded-lg p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-200">Email Notifications</span>
              <label htmlFor="email-toggle" className="flex items-center cursor-pointer">
                <div className="relative">
                  <input type="checkbox" id="email-toggle" className="sr-only" />
                  <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
                  <div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition"></div>
                </div>
              </label>
            </div>
             <div className="flex items-center justify-between">
              <span className="text-gray-200">Push Notifications</span>
              <label htmlFor="push-toggle" className="flex items-center cursor-pointer">
                <div className="relative">
                  <input type="checkbox" id="push-toggle" className="sr-only" defaultChecked />
                  <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
                  <div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition checked:bg-indigo-500"></div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* API Key Section - Informational Only */}
         <div>
          <h3 className="text-lg font-semibold text-gray-200 mb-4">API Configuration</h3>
          <div className="bg-gray-700/50 rounded-lg p-4">
            <p className="text-sm text-gray-400">
              Your Google Gemini API key is configured via an environment variable (`API_KEY`) and is not displayed here for security reasons.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SettingsView;
