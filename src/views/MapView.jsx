import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LeafletMap } from '../components/LeafletMap';

export const MapView = () => {
  const { 
    reports, 
    setSelectedReport, 
    filterStatus, 
    setFilterStatus, 
    searchQuery, 
    setSearchQuery,
    setActiveTab 
  } = useApp();

  const [viewMode, setViewMode] = useState('map'); // 'map' | 'list'
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  // Filter reports
  const filteredReports = reports.filter((rep) => {
    // Status filter
    if (filterStatus === 'pending' && rep.status !== 'Pendente') return false;
    if (filterStatus === 'in_progress' && rep.status !== 'Em análise') return false;
    if (filterStatus === 'resolved' && rep.status !== 'Limpo') return false;

    // Search query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match = 
        rep.title.toLowerCase().includes(q) ||
        rep.address.toLowerCase().includes(q) ||
        rep.categoryLabel.toLowerCase().includes(q);
      if (!match) return false;
    }

    return true;
  });

  const pendingCount = reports.filter(r => r.status === 'Pendente').length;
  const inProgressCount = reports.filter(r => r.status === 'Em análise').length;
  const resolvedCount = reports.filter(r => r.status === 'Limpo').length;

  return (
    <div className="w-full h-screen pt-16 pb-20 md:pb-0 relative flex flex-col overflow-hidden bg-background">
      {/* Top Filter Chips Bar */}
      <div className="absolute top-18 left-0 right-0 z-[400] px-4 md:px-8 pointer-events-none flex flex-col gap-2">
        {/* Mobile Search Overlay */}
        <div className="flex items-center gap-2 pointer-events-auto max-w-md mx-auto w-full md:hidden">
          <div className="relative flex-1 bg-surface-container-lowest/95 dark:bg-inverse-surface/95 backdrop-blur-md rounded-2xl shadow-[0_4px_16px_rgba(15,23,42,0.12)] border border-outline-variant/30 overflow-hidden">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar bairro ou endereço..."
              className="w-full bg-transparent py-2.5 pl-10 pr-8 text-xs font-medium text-on-surface dark:text-inverse-on-surface focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-xs"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pointer-events-auto scrollbar-none max-w-3xl mx-auto w-full">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm flex items-center gap-1 backdrop-blur-md ${
              filterStatus === 'all'
                ? 'bg-primary text-on-primary shadow-[0_4px_12px_rgba(0,108,73,0.3)]'
                : 'bg-surface-container-lowest/90 dark:bg-inverse-surface/90 text-on-surface-variant dark:text-outline border border-outline-variant/40 hover:bg-surface-container-low'
            }`}
          >
            <span>Todos</span>
            <span className="text-[10px] bg-black/10 px-1.5 py-0.2 rounded-full">
              {reports.length}
            </span>
          </button>

          <button
            onClick={() => setFilterStatus('pending')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm flex items-center gap-1 backdrop-blur-md ${
              filterStatus === 'pending'
                ? 'bg-secondary-container text-white shadow-[0_4px_12px_rgba(253,118,26,0.35)]'
                : 'bg-surface-container-lowest/90 dark:bg-inverse-surface/90 text-secondary border border-secondary/30 hover:bg-orange-50'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-ping"></span>
            <span>Pendentes</span>
            <span className="text-[10px] bg-black/10 px-1.5 py-0.2 rounded-full font-bold">
              {pendingCount}
            </span>
          </button>

          <button
            onClick={() => setFilterStatus('in_progress')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm flex items-center gap-1 backdrop-blur-md ${
              filterStatus === 'in_progress'
                ? 'bg-tertiary text-white shadow-[0_4px_12px_rgba(43,105,84,0.35)]'
                : 'bg-surface-container-lowest/90 dark:bg-inverse-surface/90 text-tertiary border border-tertiary/30 hover:bg-emerald-50'
            }`}
          >
            <span>Em Análise</span>
            <span className="text-[10px] bg-black/10 px-1.5 py-0.2 rounded-full font-bold">
              {inProgressCount}
            </span>
          </button>

          <button
            onClick={() => setFilterStatus('resolved')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm flex items-center gap-1 backdrop-blur-md ${
              filterStatus === 'resolved'
                ? 'bg-primary-container text-on-primary-container shadow-[0_4px_12px_rgba(16,185,129,0.35)]'
                : 'bg-surface-container-lowest/90 dark:bg-inverse-surface/90 text-primary border border-primary/30 hover:bg-emerald-50'
            }`}
          >
            <span className="material-symbols-outlined text-[14px] fill-icon">check_circle</span>
            <span>Limpos</span>
            <span className="text-[10px] bg-black/10 px-1.5 py-0.2 rounded-full font-bold">
              {resolvedCount}
            </span>
          </button>
        </div>
      </div>

      {/* Main View Area (Map or List) */}
      <div className="flex-1 w-full h-full relative">
        {viewMode === 'map' ? (
          <LeafletMap 
            reports={filteredReports} 
            onSelectReport={(rep) => setSelectedReport(rep)} 
          />
        ) : (
          /* List Mode */
          <div className="w-full h-full overflow-y-auto px-4 md:px-8 pt-24 pb-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-on-surface dark:text-inverse-on-surface">
                Ocorrências na Região ({filteredReports.length})
              </h2>
              <span className="text-xs text-on-surface-variant">
                Ordenado por proximidade
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredReports.map((report) => {
                const isResolved = report.status === 'Limpo';
                return (
                  <article
                    key={report.id}
                    onClick={() => setSelectedReport(report)}
                    className="bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl border border-outline-variant/30 overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-lg transition-all cursor-pointer group flex flex-col"
                  >
                    <div className="relative h-44 w-full bg-surface-container-high overflow-hidden">
                      <img
                        src={report.imageUrl}
                        alt={report.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2.5 right-2.5">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${
                          isResolved
                            ? 'bg-primary-container text-on-primary-container'
                            : report.status === 'Pendente'
                            ? 'bg-secondary-container text-white animate-pulse-glow'
                            : 'bg-tertiary text-on-tertiary'
                        }`}>
                          {report.status}
                        </span>
                      </div>
                      <div className="absolute bottom-2.5 left-2.5">
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-surface-container-lowest/90 text-on-surface backdrop-blur-md">
                          {report.categoryLabel}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 flex flex-col justify-between flex-1 gap-2">
                      <div>
                        <h3 className={`text-sm font-bold text-on-surface dark:text-inverse-on-surface leading-tight line-clamp-1 ${
                          isResolved ? 'line-through decoration-outline/50 opacity-80' : ''
                        }`}>
                          {report.title}
                        </h3>
                        <p className="text-xs text-on-surface-variant dark:text-outline flex items-center gap-1 mt-1 truncate">
                          <span className="material-symbols-outlined text-[14px]">location_on</span>
                          {report.address}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20 text-xs text-on-surface-variant">
                        <span>{report.createdAt}</span>
                        <span className="font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Ver detalhes
                          <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Floating Action Button (FAB) to toggle between Map & List view */}
      <button
        onClick={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
        title={viewMode === 'map' ? 'Ver em formato de lista' : 'Ver no mapa interativo'}
        className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-[400] w-14 h-14 bg-primary text-on-primary rounded-2xl flex items-center justify-center shadow-[0_6px_20px_rgba(0,108,73,0.4)] hover:scale-105 active:scale-95 transition-all"
      >
        <span className="material-symbols-outlined text-2xl fill-icon">
          {viewMode === 'map' ? 'view_list' : 'map'}
        </span>
      </button>
    </div>
  );
};
