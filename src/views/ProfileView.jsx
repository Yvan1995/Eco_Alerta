import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const ProfileView = () => {
  const { user, reports, setSelectedReport, logout, setActiveTab } = useApp();
  const [reportTab, setReportTab] = useState('all'); // 'all' | 'pending' | 'in_progress' | 'resolved'

  // Filter user reports
  const userReports = reports.filter((r) => r.isUserReport);

  const filteredUserReports = userReports.filter((r) => {
    if (reportTab === 'pending') return r.status === 'Pendente';
    if (reportTab === 'in_progress') return r.status === 'Em análise';
    if (reportTab === 'resolved') return r.status === 'Limpo';
    return true;
  });

  return (
    <div className="min-h-screen pt-20 pb-28 px-4 md:px-8 bg-surface dark:bg-on-surface transition-colors flex justify-center">
      <main className="w-full max-w-2xl flex flex-col gap-6 animate-fade-in-up">
        {/* Profile Hero Section */}
        <section className="flex flex-col items-center justify-center text-center gap-3 bg-surface-container-lowest dark:bg-inverse-surface p-6 rounded-3xl border border-outline-variant/30 shadow-sm relative overflow-hidden">
          <div className="relative">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface-container-lowest dark:border-inverse-surface shadow-md">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            {user.verified && (
              <div 
                className="absolute -bottom-1 -right-1 bg-primary-container text-on-primary-container rounded-full w-8 h-8 flex items-center justify-center shadow-md border-2 border-surface"
                title="Cidadão Verificado"
              >
                <span className="material-symbols-outlined text-[16px] fill-icon">
                  verified
                </span>
              </div>
            )}
          </div>

          <div>
            <h1 className="text-xl md:text-2xl font-bold text-on-surface dark:text-inverse-on-surface">
              {user.name}
            </h1>
            <p className="text-xs text-on-surface-variant dark:text-outline mb-2">
              {user.email}
            </p>
            <span className="inline-flex items-center gap-1 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-fixed-dim px-3.5 py-1 rounded-full text-xs font-bold border border-primary/20">
              <span className="material-symbols-outlined text-[15px] fill-icon">
                local_florist
              </span>
              {user.role}
            </span>
          </div>

          {/* Gamification Progress to Next Level */}
          <div className="w-full max-w-sm mt-2 flex flex-col gap-1.5">
            <div className="flex justify-between text-[11px] font-semibold text-on-surface-variant">
              <span>Nível {user.level} (Guardiã)</span>
              <span>{user.ecoPoints} / 600 pts para Nível 4</span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-container to-primary rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, (user.ecoPoints / 600) * 100)}%` }}
              ></div>
            </div>
          </div>
        </section>

        {/* Stats Bento Grid */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* Stat 1: Reportadas */}
          <div className="bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl p-4 border border-outline-variant/30 flex flex-col items-center justify-center text-center shadow-sm">
            <span className="text-2xl font-bold text-on-surface dark:text-inverse-on-surface">
              {user.reportsCount}
            </span>
            <span className="text-[11px] font-semibold text-outline uppercase tracking-wider mt-1">
              Reportadas
            </span>
          </div>

          {/* Stat 2: Pontos Eco */}
          <div className="bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl p-4 border border-outline-variant/30 flex flex-col items-center justify-center text-center shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/20 to-transparent"></div>
            <span className="text-2xl font-bold text-primary dark:text-primary-fixed-dim relative z-10">
              {user.ecoPoints}
            </span>
            <span className="text-[11px] font-bold text-primary dark:text-primary-fixed-dim relative z-10 uppercase tracking-wider mt-1">
              Pontos Eco
            </span>
          </div>

          {/* Stat 3: Focos Limpos */}
          <div className="bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl p-4 border border-outline-variant/30 flex flex-col items-center justify-center text-center shadow-sm">
            <span className="text-2xl font-bold text-primary-container">
              {user.resolvedCount}
            </span>
            <span className="text-[11px] font-semibold text-outline uppercase tracking-wider mt-1">
              Resolvidos
            </span>
          </div>

          {/* Stat 4: Impacto Urbano */}
          <div className="bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl p-4 border border-outline-variant/30 flex flex-col items-center justify-center text-center shadow-sm">
            <span className="text-2xl font-bold text-secondary">
              98%
            </span>
            <span className="text-[11px] font-semibold text-outline uppercase tracking-wider mt-1">
              Engajamento
            </span>
          </div>
        </section>

        {/* User Reports List */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
            <h2 className="text-lg font-bold text-on-surface dark:text-inverse-on-surface">
              Minhas Denúncias ({userReports.length})
            </h2>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-surface-container-low dark:bg-inverse-surface p-1 rounded-xl">
              <button
                onClick={() => setReportTab('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  reportTab === 'all'
                    ? 'bg-surface-container-lowest dark:bg-on-surface text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => setReportTab('pending')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  reportTab === 'pending'
                    ? 'bg-surface-container-lowest dark:bg-on-surface text-secondary shadow-sm'
                    : 'text-on-surface-variant hover:text-secondary'
                }`}
              >
                Pendentes
              </button>
              <button
                onClick={() => setReportTab('in_progress')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  reportTab === 'in_progress'
                    ? 'bg-surface-container-lowest dark:bg-on-surface text-tertiary shadow-sm'
                    : 'text-on-surface-variant hover:text-tertiary'
                }`}
              >
                Em Análise
              </button>
              <button
                onClick={() => setReportTab('resolved')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  reportTab === 'resolved'
                    ? 'bg-surface-container-lowest dark:bg-on-surface text-primary-container shadow-sm'
                    : 'text-on-surface-variant hover:text-primary-container'
                }`}
              >
                Limpas
              </button>
            </div>
          </div>

          {filteredUserReports.length === 0 ? (
            <div className="p-8 text-center bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl border border-outline-variant/30 flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-4xl text-outline">
                inventory_2
              </span>
              <p className="text-xs text-on-surface-variant">
                Nenhuma denúncia encontrada nesta categoria.
              </p>
              <button
                onClick={() => setActiveTab('report')}
                className="mt-2 text-xs font-bold text-primary hover:underline"
              >
                Registrar primeira denúncia
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {filteredUserReports.map((report) => {
                const isResolved = report.status === 'Limpo';
                return (
                  <article
                    key={report.id}
                    onClick={() => setSelectedReport(report)}
                    className="bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl border border-outline-variant/30 overflow-hidden flex flex-row items-center p-3 gap-3 shadow-sm hover:border-outline-variant transition-all cursor-pointer group"
                  >
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container-high relative">
                      <img
                        src={report.imageUrl}
                        alt={report.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      {isResolved && (
                        <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] flex items-center justify-center">
                          <span className="material-symbols-outlined text-white text-xl fill-icon">
                            check_circle
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col justify-center overflow-hidden">
                      <div className="flex justify-between items-start mb-0.5">
                        <h3 className={`text-xs font-bold text-on-surface dark:text-inverse-on-surface truncate ${
                          isResolved ? 'line-through decoration-outline/50 opacity-80' : ''
                        }`}>
                          {report.title}
                        </h3>
                      </div>
                      <p className="text-[11px] text-outline flex items-center gap-1 mb-2 truncate">
                        <span className="material-symbols-outlined text-[13px]">location_on</span>
                        {report.address}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isResolved
                            ? 'bg-primary-container text-on-primary-container'
                            : report.status === 'Pendente'
                            ? 'bg-secondary-container text-white'
                            : 'bg-tertiary text-on-tertiary'
                        }`}>
                          <span className="material-symbols-outlined text-[11px] fill-icon">
                            {isResolved ? 'check_circle' : report.status === 'Pendente' ? 'pending' : 'manage_search'}
                          </span>
                          {report.status}
                        </span>

                        <span className="text-[10px] text-on-surface-variant">
                          {report.createdAt}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Action / Logout */}
        <section className="pt-2 flex flex-col gap-2">
          <button
            onClick={logout}
            className="w-full py-3 rounded-2xl border border-error/30 text-error hover:bg-error/10 text-xs font-bold transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">logout</span>
            Encerrar Sessão
          </button>
        </section>
      </main>
    </div>
  );
};
