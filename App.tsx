
import React, { useState } from 'react';
import { useAppContext } from './context/AppContext';
import DashboardLayout from './components/DashboardLayout';
import Login from './components/Login';
import Register from './components/Register';

const App: React.FC = () => {
  const { isAuthenticated } = useAppContext();
  const [authPage, setAuthPage] = useState<'login' | 'register'>('login');

  if (!isAuthenticated) {
    switch(authPage) {
      case 'login':
        return <Login onSwitchToRegister={() => setAuthPage('register')} />;
      case 'register':
        return <Register onSwitchToLogin={() => setAuthPage('login')} />;
      default:
        return <Login onSwitchToRegister={() => setAuthPage('register')} />;
    }
  }

  return (
    <div className="min-h-screen">
      <DashboardLayout />
    </div>
  );
};

export default App;