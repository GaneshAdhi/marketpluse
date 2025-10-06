import React from 'react';
import { useAppContext } from '../../context/AppContext';
import Sidebar from './Sidebar';
import Header from './Header';
import Dashboard from '../dashboard/Dashboard';
import TradingView from '../trading/TradingView';
import CrmView from '../crm/CrmView';
import TasksView from '../tasks/TasksView';
import AiAssistantView from '../ai/AiAssistantView';
import SettingsView from '../settings/SettingsView';
import ToastContainer from '../shared/Toast';

const MainLayout: React.FC = () => {
  const { currentView } = useAppContext();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'trading':
        return <TradingView />;
      case 'crm':
        return <CrmView />;
      case 'tasks':
        return <TasksView />;
      case 'ai':
        return <AiAssistantView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 font-sans">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-900 p-4 sm:p-6 lg:p-8">
          {renderView()}
        </main>
      </div>
      <ToastContainer />
    </div>
  );
};

export default MainLayout;
