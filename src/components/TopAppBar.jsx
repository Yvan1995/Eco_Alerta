import React from 'react';
import { useApp } from '../context/AppContext';

export const TopAppBar = () => {
  const { 
    activeTab, 
    setActiveTab, 
    searchQuery, 
    setSearchQuery, 
    setShowNotifications, 
    user,
    darkMode,
    setDarkMode
  } = useApp();

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-surface/90 dark:bg-on-surface/95 backdrop-blur-md border-b border-outline-variant/30 z-40 px-4 md:px-8 flex items-center justify-between transition-colors">
      {/* Brand / Logo */}
      <div 
        onClick={() => setActiveTab('map')}
        className="flex items-center gap-2 cursor-pointer select-none group shrink-0"
      >
        <div className="w-10 h-10 rounded-xl bg-primary-container/20 dark:bg-primary-container/30 flex items-center justify-center text-primary dark:text-primary-fixed-dim transition-transform group-hover:scale-105">
          <span className="material-symbols-outlined text-2xl fill-icon">eco</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tight text-primary dark:text-primary-fixed-dim flex items-center gap-1">
            EcoDenúncia
            <span className="text-[10px] font-semibold uppercase tracking-wider bg-primary/10 dark:bg-primary/30 text-primary dark:text-primary-fixed-dim px-1.5 py-0.5 rounded-full">
              2.0
            </span>
          </span>
        </div>
      </div>

      {/* Desktop Search Bar (Hidden on Mobile) */}
      {activeTab === 'map' && (
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4 lg:mx-6 min-w-0 relative">
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/70 text-xl">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por endereço, bairro ou categoria..."
            className="w-full bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/40 rounded-full py-2 pl-10 pr-4 text-sm text-on-surface dark:text-inverse-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary text-xs bg-surface-variant/50 rounded-full w-5 h-5 flex items-center justify-center"
            >
              ✕
            </button>
          )}
        </div>
      )}

      {/* Action Buttons & Profile */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Desktop Create Report Button */}
        <button
          onClick={() => setActiveTab('report')}
          className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all active:scale-95 ${
            activeTab === 'report'
              ? 'bg-primary-container text-on-primary-container ring-2 ring-primary/30'
              : 'bg-primary text-on-primary hover:bg-surface-tint shadow-[0_4px_12px_rgba(0,108,73,0.25)]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px] fill-icon">add_a_photo</span>
          <span>Nova Denúncia</span>
        </button>
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "Mudar para modo claro" : "Mudar para modo escuro"}
          className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-variant/50 dark:hover:bg-inverse-surface transition-colors active:scale-95"
        >
          <span className="material-symbols-outlined text-[22px]">
            {darkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>

        {/* Notifications Icon with Badge */}
        <button
          onClick={() => setShowNotifications(true)}
          title="Notificações"
          className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-variant/50 dark:hover:bg-inverse-surface transition-colors relative active:scale-95"
        >
          <span className="material-symbols-outlined text-[22px]">notifications</span>
          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-secondary-container rounded-full ring-2 ring-surface"></span>
        </button>

        {/* User Mini Avatar / Status */}
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 pl-2 pr-3 py-1 rounded-full border transition-all ${
            activeTab === 'profile'
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-outline-variant/30 hover:bg-surface-container-low dark:hover:bg-inverse-surface text-on-surface dark:text-inverse-on-surface'
          }`}
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-7 h-7 rounded-full object-cover ring-1 ring-primary/40"
          />
          <span className="text-xs font-semibold hidden sm:inline max-w-[100px] truncate">
            {user.name.split(' ')[0]}
          </span>
          <span className="text-[11px] font-bold text-primary bg-primary-container/20 px-1.5 py-0.5 rounded-full hidden sm:inline">
            {user.ecoPoints} pts
          </span>
        </button>
      </div>
    </header>
  );
};
