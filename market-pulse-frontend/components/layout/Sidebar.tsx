import React, { useState } from 'react';
import type { View } from '../../types';
import { ChartBarIcon, UsersIcon, HomeIcon, SparklesIcon, ClipboardDocumentListIcon, Cog6ToothIcon, ArrowLeftOnRectangleIcon } from '../shared/icons/Icons';
import { useAppContext } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import Modal from '../shared/Modal';

const Sidebar: React.FC = () => {
  const { currentView, setCurrentView } = useAppContext();
  const { logout } = useAuth();
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
    { id: 'trading', label: 'Trading & RSI', icon: ChartBarIcon },
    { id: 'crm', label: 'CRM', icon: UsersIcon },
    { id: 'tasks', label: 'Tasks & Alerts', icon: ClipboardDocumentListIcon },
    { id: 'ai', label: 'AI Assistant', icon: SparklesIcon },
  ];

  const handleLogout = () => {
    logout();
    setIsLogoutModalOpen(false);
  }

  return (
    <>
      <div className="w-16 sm:w-64 bg-gray-900 border-r border-gray-700 flex flex-col">
        <div className="flex items-center justify-center sm:justify-start h-20 px-4 border-b border-gray-700">
          <SparklesIcon className="h-8 w-8 text-indigo-400" />
          <h1 className="hidden sm:block text-xl font-bold ml-3 text-gray-100">MarketPulse</h1>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id as View)}
              className={`flex items-center justify-center sm:justify-start w-full py-2.5 px-4 rounded-lg transition-colors duration-200 ${
                currentView === item.id
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <item.icon className="h-6 w-6" />
              <span className="hidden sm:block ml-4 text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="px-2 py-4 border-t border-gray-700">
          <button
              key='settings'
              onClick={() => setCurrentView('settings' as View)}
              className={`flex items-center justify-center sm:justify-start w-full py-2.5 px-4 rounded-lg transition-colors duration-200 ${
                currentView === 'settings'
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <Cog6ToothIcon className="h-6 w-6" />
              <span className="hidden sm:block ml-4 text-sm font-medium">Settings</span>
            </button>
            <button
              onClick={() => setIsLogoutModalOpen(true)}
              className={`flex items-center justify-center sm:justify-start w-full py-2.5 px-4 rounded-lg transition-colors duration-200 text-gray-400 hover:bg-gray-700 hover:text-white mt-2`}
            >
              <ArrowLeftOnRectangleIcon className="h-6 w-6" />
              <span className="hidden sm:block ml-4 text-sm font-medium">Logout</span>
            </button>
        </div>
      </div>
      <Modal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        title="Confirm Logout"
        description="Are you sure you want to log out of your account?"
      >
        <div className="mt-4 flex justify-end space-x-4">
          <button
            onClick={() => setIsLogoutModalOpen(false)}
            className="px-4 py-2 rounded-md font-semibold bg-gray-600 text-gray-200 hover:bg-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-md font-semibold bg-red-600 text-white hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </Modal>
    </>
  );
};

export default Sidebar;