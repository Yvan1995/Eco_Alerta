import React from 'react';
import { useApp } from '../context/AppContext';

export const BottomNavBar = () => {
  const { activeTab, setActiveTab } = useApp();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-surface/95 dark:bg-on-surface/95 backdrop-blur-lg border-t border-outline-variant/30 px-6 py-2 pb-safe rounded-t-2xl shadow-[0_-4px_20px_rgba(11,28,48,0.06)] flex items-center justify-around md:hidden transition-colors">
      {/* Tab: Mapa / Home */}
      <button
        onClick={() => setActiveTab('map')}
        className={`flex flex-col items-center justify-center py-1 transition-all duration-200 ${
          activeTab === 'map'
            ? 'text-on-primary-container bg-primary-container/20 dark:bg-primary-container/30 px-5 rounded-full scale-105'
            : 'text-on-surface-variant dark:text-outline hover:text-primary'
        }`}
      >
        <span 
          className={`material-symbols-outlined text-[24px] ${activeTab === 'map' ? 'fill-icon text-primary dark:text-primary-fixed-dim' : ''}`}
        >
          home_pin
        </span>
        <span className={`text-[11px] mt-0.5 ${activeTab === 'map' ? 'font-bold text-primary dark:text-primary-fixed-dim' : 'font-medium'}`}>
          Mapa
        </span>
      </button>

      {/* Tab: Relatar (Featured Hero Button) */}
      <button
        onClick={() => setActiveTab('report')}
        className={`flex flex-col items-center justify-center -translate-y-2 transition-all duration-200 ${
          activeTab === 'report' ? 'scale-110' : 'hover:scale-105 active:scale-95'
        }`}
      >
        <div className="w-13 h-13 p-3 rounded-2xl bg-primary text-on-primary shadow-[0_6px_20px_rgba(0,108,73,0.35)] flex items-center justify-center border-2 border-surface">
          <span className="material-symbols-outlined text-[26px] fill-icon">
            add_a_photo
          </span>
        </div>
        <span className={`text-[11px] mt-1 ${activeTab === 'report' ? 'font-bold text-primary dark:text-primary-fixed-dim' : 'font-medium text-on-surface-variant'}`}>
          Relatar
        </span>
      </button>

      {/* Tab: Perfil */}
      <button
        onClick={() => setActiveTab('profile')}
        className={`flex flex-col items-center justify-center py-1 transition-all duration-200 ${
          activeTab === 'profile'
            ? 'text-on-primary-container bg-primary-container/20 dark:bg-primary-container/30 px-5 rounded-full scale-105'
            : 'text-on-surface-variant dark:text-outline hover:text-primary'
        }`}
      >
        <span 
          className={`material-symbols-outlined text-[24px] ${activeTab === 'profile' ? 'fill-icon text-primary dark:text-primary-fixed-dim' : ''}`}
        >
          person
        </span>
        <span className={`text-[11px] mt-0.5 ${activeTab === 'profile' ? 'font-bold text-primary dark:text-primary-fixed-dim' : 'font-medium'}`}>
          Perfil
        </span>
      </button>
    </nav>
  );
};
