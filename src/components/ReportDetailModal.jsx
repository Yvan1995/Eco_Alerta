import React from 'react';
import { useApp } from '../context/AppContext';

export const ReportDetailModal = () => {
  const {
    reports,
    selectedReport,
    setSelectedReport,
    startReportAnalysis,
    resolveReport,
    toggleReportLike
  } = useApp();

  if (!selectedReport) return null;

  const currentReport = reports.find((r) => r.id === selectedReport.id) || selectedReport;
  const isResolved = currentReport.status === 'Limpo';
  const isInAnalysis = currentReport.status === 'Em análise';

  const handleStartAnalysis = () => {
    startReportAnalysis(currentReport.id);
  };

  const handleResolve = () => {
    resolveReport(currentReport.id);
    setSelectedReport(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 bg-on-surface/50 backdrop-blur-sm animate-fade-in-up">
      {/* Modal Container */}
      <div 
        className="w-full max-w-lg bg-surface dark:bg-on-surface rounded-t-3xl md:rounded-3xl shadow-2xl border border-outline-variant/30 overflow-hidden flex flex-col max-h-[90vh] transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar with Drag Handle for mobile */}
        <div className="relative">
          <div className="w-12 h-1.5 bg-outline-variant/60 rounded-full mx-auto my-2 md:hidden"></div>
          
          {/* Photo */}
          <div className="relative h-60 w-full bg-surface-container-high overflow-hidden">
            <img
              src={currentReport.imageUrl}
              alt={currentReport.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>

            {/* Close Button */}
            <button
              onClick={() => setSelectedReport(null)}
              className="absolute top-3 right-3 w-9 h-9 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>

            {/* Top Badges */}
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-sm ${
                isResolved
                  ? 'bg-primary-container text-on-primary-container'
                  : isInAnalysis
                    ? 'bg-tertiary text-on-tertiary'
                    : 'bg-secondary-container text-white animate-pulse-glow'
              }`}>
                {currentReport.status}
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-surface-container-lowest/90 text-on-surface backdrop-blur-md">
                {currentReport.categoryLabel}
              </span>
            </div>

            {/* Title over Image */}
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <h3 className="text-xl font-bold leading-tight drop-shadow-md">
                {currentReport.title}
              </h3>
              <p className="text-xs text-slate-200 flex items-center gap-1 mt-1 drop-shadow">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                {currentReport.address}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-5 overflow-y-auto flex flex-col gap-5 flex-1">
          {/* Timeline Progress Tracker (as per DESIGN.md specifications) */}
          <div className="bg-surface-container-lowest dark:bg-inverse-surface rounded-2xl p-4 border border-outline-variant/30">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-3">
              Progresso do Monitoramento
            </h4>
            <div className="flex items-center justify-between relative">
              {/* Connector line */}
              <div className="absolute top-4 left-6 right-6 h-1 bg-outline-variant/30 -z-0">
                <div 
                  className={`h-full bg-primary transition-all duration-500 ${
                    isResolved ? 'w-full' : isInAnalysis ? 'w-1/2' : 'w-1/6'
                  }`}
                ></div>
              </div>

              {/* Step 1: Registrado */}
              <div className="flex flex-col items-center gap-1 z-10">
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-bold shadow-sm">
                  <span className="material-symbols-outlined text-[16px]">check</span>
                </div>
                <span className="text-[10px] font-semibold text-on-surface">Registrado</span>
              </div>

              {/* Step 2: Em Análise */}
              <div className="flex flex-col items-center gap-1 z-10">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm transition-colors ${
                  isResolved || isInAnalysis
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-high text-on-surface-variant'
                }`}>
                  <span className="material-symbols-outlined text-[16px]">manage_search</span>
                </div>
                <span className="text-[10px] font-semibold text-on-surface">Em Análise</span>
              </div>

              {/* Step 3: Limpo / Concluído */}
              <div className="flex flex-col items-center gap-1 z-10">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${
                  isResolved
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface-container-high text-outline'
                }`}>
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                </div>
                <span className="text-[10px] font-semibold text-on-surface">Limpo</span>
              </div>
            </div>
          </div>

          {/* Description & Author info */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
              Descrição do Relato
            </h4>
            <p className="text-sm text-on-surface dark:text-inverse-on-surface leading-relaxed bg-surface-container-lowest dark:bg-inverse-surface p-3.5 rounded-2xl border border-outline-variant/30">
              {currentReport.description}
            </p>
          </div>

          {/* Author Badge */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low dark:bg-inverse-surface/60 border border-outline-variant/20">
            <div className="flex items-center gap-3">
              <img
                src={currentReport.authorAvatar}
                alt={currentReport.author}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/30"
              />
              <div>
                <p className="text-xs font-bold text-on-surface dark:text-inverse-on-surface">
                  {currentReport.author}
                </p>
                <p className="text-[11px] text-on-surface-variant">
                  Enviado {currentReport.createdAt}
                </p>
              </div>
            </div>

            <button
              onClick={() => toggleReportLike(currentReport.id)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/40 text-xs font-semibold text-primary hover:bg-primary/10 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined text-[16px] fill-icon">thumb_up</span>
              {currentReport.likes || 0}
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant/20">
            {isResolved ? (
              <div className="w-full py-3 px-4 rounded-xl bg-primary-container/20 text-primary-container dark:text-primary-fixed text-sm font-bold flex items-center justify-center gap-2">
                <span className="material-symbols-outlined fill-icon text-xl">verified</span>
                Foco Totalmente Resolvido
              </div>
            ) : isInAnalysis ? (
              <button
                onClick={handleResolve}
                className="w-full py-3.5 px-4 rounded-xl bg-primary text-on-primary font-bold text-sm flex items-center justify-center gap-2 hover:bg-surface-tint active:scale-[0.98] shadow-md transition-all"
              >
                <span className="material-symbols-outlined fill-icon text-xl">task_alt</span>
                Confirmar Limpeza (+25 Pontos Eco)
              </button>
            ) : (
              <button
                onClick={handleStartAnalysis}
                className="w-full py-3.5 px-4 rounded-xl bg-tertiary text-on-tertiary font-bold text-sm flex items-center justify-center gap-2 hover:bg-tertiary/90 active:scale-[0.98] shadow-md transition-all"
              >
                <span className="material-symbols-outlined fill-icon text-xl">manage_search</span>
                Iniciar Análise / Vistoria (+10 Pontos Eco)
              </button>
            )}

            <button
              onClick={() => setSelectedReport(null)}
              className="w-full py-3 px-4 rounded-xl border border-outline-variant/40 text-on-surface-variant font-semibold text-sm hover:bg-surface-container-low transition-colors"
            >
              Voltar ao Mapa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
