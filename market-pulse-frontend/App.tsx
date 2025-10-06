import React from 'react';
import { AppProvider } from './context/AppContext';
import { useAuth } from './context/AuthContext';
import LoginView from './components/auth/LoginView';
import MainLayout from './components/layout/MainLayout';

const App: React.FC = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginView />;
  }

  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
};

export default App;