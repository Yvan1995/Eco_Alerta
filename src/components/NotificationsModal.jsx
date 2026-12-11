import React from 'react';
import { useApp } from '../context/AppContext';

export const NotificationsModal = () => {
  const { showNotifications, setShowNotifications, user } = useApp();

  if (!showNotifications) return null;

  const notifications = [
    {
      id: 1,
      icon: 'military_tech',
      iconColor: 'text-primary bg-primary-container/20',
      title: 'Parabéns pelo Nível 3!',
      description: `Você atingiu ${user.ecoPoints} Pontos Eco e agora é ${user.role}.`,
      time: 'Há 10 min',
      unread: true
    },
    {
      id: 2,
      icon: 'cleaning_services',
      iconColor: 'text-secondary-container bg-secondary-container/20',
      title: 'Equipe de Zeladoria a Caminho',
      description: 'A prefeitura agendou vistoria para o descarte na Av. Tancredo Neves.',
      time: 'Há 1 hora',
      unread: true
    },
    {
      id: 3,
      icon: 'check_circle',
      iconColor: 'text-primary-container bg-primary-container/20',
      title: 'Limpeza Verificada',
      description: 'O foco da Av. Paulista, 1578 foi marcado como 100% Limpo!',
      time: 'Ontem',
      unread: false
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end p-4 md:p-6 bg-on-surface/40 backdrop-blur-xs">
      <div 
        className="w-full max-w-sm bg-surface dark:bg-on-surface rounded-3xl shadow-2xl border border-outline-variant/30 overflow-hidden flex flex-col mt-12 animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-outline-variant/20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary fill-icon">notifications</span>
            <h3 className="font-bold text-sm text-on-surface dark:text-inverse-on-surface">
              Notificações
            </h3>
          </div>
          <button
            onClick={() => setShowNotifications(false)}
            className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container-low transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Notifications List */}
        <div className="p-3 flex flex-col gap-2 max-h-96 overflow-y-auto">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-3 rounded-2xl flex items-start gap-3 transition-colors ${
                notif.unread
                  ? 'bg-surface-container-lowest dark:bg-inverse-surface border border-outline-variant/30'
                  : 'bg-transparent hover:bg-surface-container-low'
              }`}
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${notif.iconColor}`}>
                <span className="material-symbols-outlined text-xl fill-icon">{notif.icon}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-on-surface dark:text-inverse-on-surface">
                    {notif.title}
                  </h4>
                  <span className="text-[10px] text-on-surface-variant">{notif.time}</span>
                </div>
                <p className="text-xs text-on-surface-variant dark:text-outline mt-0.5 leading-snug">
                  {notif.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 bg-surface-container-low dark:bg-inverse-surface/40 border-t border-outline-variant/20 text-center">
          <button
            onClick={() => setShowNotifications(false)}
            className="text-xs font-bold text-primary hover:underline"
          >
            Marcar todas como lidas
          </button>
        </div>
      </div>
    </div>
  );
};
