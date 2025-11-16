
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useAppContext } from '../context/AppContext';
import { Module } from '../types';

// Lazy load module components for better performance
const Marketplace = React.lazy(() => import('./modules/Marketplace'));
const LandLeasing = React.lazy(() => import('./modules/LandLeasing'));
const MachineryRental = React.lazy(() => import('./modules/MachineryRental'));
const SoilTesting = React.lazy(() => import('./modules/SoilTesting'));
const LoanFinance = React.lazy(() => import('./modules/LoanFinance'));
const GodownStorage = React.lazy(() => import('./modules/GodownStorage'));
const AdminDashboard = React.lazy(() => import('./modules/AdminDashboard'));
const UserProfile = React.lazy(() => import('./modules/UserProfile'));
const UserDetails = React.lazy(() => import('./modules/UserDetails'));


const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { activeModule } = useAppContext();

  const renderModule = () => {
    switch (activeModule) {
      case Module.MARKETPLACE:
        return <Marketplace />;
      case Module.LAND_LEASING:
        return <LandLeasing />;
      case Module.MACHINERY_RENTAL:
        return <MachineryRental />;
      case Module.SOIL_TESTING:
        return <SoilTesting />;
      case Module.LOAN_FINANCE:
        return <LoanFinance />;
      case Module.GODOWN_STORAGE:
        return <GodownStorage />;
      case Module.ADMIN_PANEL:
        return <AdminDashboard />;
      case Module.PROFILE:
        return <UserProfile />;
      case Module.USER_DETAILS:
        return <UserDetails />;
      default:
        return <div className="p-8"><h1 className="text-2xl font-bold">Welcome to your Dashboard</h1><p className="text-text-secondary mt-2">Select a module from the sidebar to get started.</p></div>;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background">
          <React.Suspense fallback={<div className="p-8">Loading...</div>}>
            {renderModule()}
          </React.Suspense>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
