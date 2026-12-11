import React from 'react';
import { useApp } from './context/AppContext';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar } from './components/BottomNavBar';
import { ReportDetailModal } from './components/ReportDetailModal';
import { NotificationsModal } from './components/NotificationsModal';
import { Toast } from './components/Toast';
import { MapView } from './views/MapView';
import { CreateReportView } from './views/CreateReportView';
import { ProfileView } from './views/ProfileView';
import { LoginView } from './views/LoginView';

export const App = () => {
  const { isAuthenticated, activeTab } = useApp();

  if (!isAuthenticated || activeTab === 'login') {
    return (
      <div className="w-full min-h-screen bg-surface dark:bg-on-surface">
        <Toast />
        <LoginView />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-surface dark:bg-on-surface text-on-surface flex flex-col relative antialiased selection:bg-primary/20">
      {/* Top Header */}
      <TopAppBar />

      {/* Main View Area */}
      <main className="flex-1 w-full flex flex-col">
        {activeTab === 'map' && <MapView />}
        {activeTab === 'report' && <CreateReportView />}
        {activeTab === 'profile' && <ProfileView />}
      </main>

      {/* Bottom Navigation for Mobile */}
      <BottomNavBar />

      {/* Global Modals & Toast */}
      <ReportDetailModal />
      <NotificationsModal />
      <Toast />
    </div>
  );
};
