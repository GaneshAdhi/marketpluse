
import React from 'react';
import type { View } from '../../types';
import { NotificationBell } from '../shared/NotificationBell';
import { useAppContext } from '../../context/AppContext';

const Header: React.FC = () => {
  const { currentView } = useAppContext();
  
  const titles: Record<View, string> = {
    dashboard: 'Dashboard Overview',
    trading: 'Market Analysis & RSI Tracker',
    crm: 'Client Relationship Management',
    tasks: 'Tasks & Notifications',
    ai: 'AI Assistant',
    settings: 'Settings & Profile',
  };

  return (
    <header className="flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8 bg-gray-900 border-b border-gray-700 flex-shrink-0">
      <h1 className="text-xl sm:text-2xl font-semibold text-gray-100">{titles[currentView]}</h1>
      <div className="flex items-center">
        <NotificationBell />
      </div>
    </header>
  );
};

export default Header;
