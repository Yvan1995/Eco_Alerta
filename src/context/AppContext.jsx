import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const AppContext = createContext();

const INITIAL_REPORTS = [
  {
    id: 'rep-1',
    title: 'Descarte Ilegal de Caixas e Entulho',
    category: 'entulho',
    categoryLabel: 'Entulho',
    status: 'Pendente',
    statusColor: 'secondary', // orange
    urgency: 'Alta',
    address: 'Av. Tancredo Neves, 450',
    coordinates: [-23.5632, -46.6542], // SP center area
    description: 'Caixas de papelão e sacos plásticos acumulados na calçada em frente ao muro comercial, bloqueando a passagem de pedestres.',
    imageUrl: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=800&q=80',
    author: 'Mariana Silva',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    createdAt: 'Há 2 horas',
    timestamp: Date.now() - 1000 * 60 * 120,
    likes: 12,
    commentsCount: 3,
    isUserReport: true
  },
  {
    id: 'rep-2',
    title: 'Área Verde Revitalizada',
    category: 'organico',
    categoryLabel: 'Orgânico',
    status: 'Limpo',
    statusColor: 'primary', // green
    urgency: 'Resolvido',
    address: 'Av. Paulista, 1578',
    coordinates: [-23.5615, -46.6560],
    description: 'Foco de lixo orgânico totalmente removido e canteiro limpo pela equipe de zeladoria urbana.',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    author: 'EcoDenúncia Coletivo',
    authorAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=400&q=80',
    createdAt: 'Ontem às 14:30',
    timestamp: Date.now() - 1000 * 60 * 60 * 24,
    likes: 34,
    commentsCount: 7,
    isUserReport: false
  },
  {
    id: 'rep-3',
    title: 'Entulho de Construção na Calçada',
    category: 'entulho',
    categoryLabel: 'Entulho',
    status: 'Pendente',
    statusColor: 'secondary',
    urgency: 'Média',
    address: 'Rua das Flores, 123',
    coordinates: [-23.5580, -46.6610],
    description: 'Restos de alvenaria e cimento deixados na calçada há mais de 3 dias sem caçamba apropriada.',
    imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80',
    author: 'Mariana Silva',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    createdAt: 'Há 1 dia',
    timestamp: Date.now() - 1000 * 60 * 60 * 26,
    likes: 8,
    commentsCount: 1,
    isUserReport: true
  },
  {
    id: 'rep-4',
    title: 'Lixeira Pública Transbordando',
    category: 'outros',
    categoryLabel: 'Outros',
    status: 'Em análise',
    statusColor: 'tertiary',
    urgency: 'Média',
    address: 'Praça Central, S/N',
    coordinates: [-23.5650, -46.6510],
    description: 'Cesto de lixo da praça lotado com resíduos espalhados pela grama ao redor.',
    imageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&w=800&q=80',
    author: 'Mariana Silva',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    createdAt: 'Há 3 horas',
    timestamp: Date.now() - 1000 * 60 * 180,
    likes: 19,
    commentsCount: 4,
    isUserReport: true
  },
  {
    id: 'rep-5',
    title: 'Descarte de Equipamentos Eletrônicos',
    category: 'eletronicos',
    categoryLabel: 'Eletrônicos',
    status: 'Pendente',
    statusColor: 'secondary',
    urgency: 'Alta',
    address: 'Rua Bela Cintra, 890',
    coordinates: [-23.5550, -46.6635],
    description: 'Monitores antigos e baterias descartados irregularmente em terreno baldio. Risco de contaminação.',
    imageUrl: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80',
    author: 'Carlos Eduardo',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    createdAt: 'Há 5 horas',
    timestamp: Date.now() - 1000 * 60 * 300,
    likes: 15,
    commentsCount: 2,
    isUserReport: false
  }
];

const INITIAL_USER = {
  name: 'Mariana Silva',
  email: 'mariana.silva@ecodenuncia.org',
  role: 'Guardiã Urbana Nível 3',
  level: 3,
  ecoPoints: 450,
  reportsCount: 14,
  resolvedCount: 9,
  verified: true,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
};

export const AppProvider = ({ children }) => {
  const [reports, setReports] = useState(() => {
    try {
      const saved = localStorage.getItem('eco_reports');
      return saved ? JSON.parse(saved) : INITIAL_REPORTS;
    } catch {
      return INITIAL_REPORTS;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('eco_user');
      return saved ? JSON.parse(saved) : INITIAL_USER;
    } catch {
      return INITIAL_USER;
    }
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    try {
      const saved = localStorage.getItem('eco_auth');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [activeTab, setActiveTab] = useState('map'); // 'map' | 'report' | 'profile' | 'login'
  const [selectedReport, setSelectedReport] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('eco_reports', JSON.stringify(reports));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [reports]);

  useEffect(() => {
    try {
      localStorage.setItem('eco_user', JSON.stringify(user));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('eco_auth', JSON.stringify(isAuthenticated));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [isAuthenticated]);

  // Handle Dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type, id: Date.now() });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const login = (email, name = 'Mariana Silva') => {
    setUser((prev) => ({
      ...prev,
      email: email || prev.email,
      name: name || prev.name
    }));
    setIsAuthenticated(true);
    setActiveTab('map');
    showToast(`Bem-vinda de volta, ${name}!`);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setActiveTab('login');
    showToast('Sessão encerrada com sucesso.', 'info');
  };

  const addReport = (newReport) => {
    const reportObj = {
      id: `rep-${Date.now()}`,
      title: newReport.title || 'Denúncia de Foco de Resíduos',
      category: newReport.category || 'outros',
      categoryLabel: newReport.categoryLabel || 'Outros',
      status: 'Pendente',
      statusColor: 'secondary',
      urgency: 'Alta',
      address: newReport.address || 'Rua das Palmeiras, 320',
      coordinates: newReport.coordinates || [-23.5620, -46.6550],
      description: newReport.description || 'Foco de lixo registrado via aplicativo.',
      imageUrl: newReport.imageUrl || 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=800&q=80',
      author: user.name,
      authorAvatar: user.avatar,
      createdAt: 'Agora mesmo',
      timestamp: Date.now(),
      likes: 1,
      commentsCount: 0,
      isUserReport: true
    };

    setReports((prev) => [reportObj, ...prev]);

    // Update User Gamification
    setUser((prev) => {
      const newPoints = prev.ecoPoints + 50;
      const newCount = prev.reportsCount + 1;
      return {
        ...prev,
        ecoPoints: newPoints,
        reportsCount: newCount
      };
    });

    // Fire celebratory confetti!
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#006c49', '#10b981', '#4edea3', '#fd761a']
      });
    } catch {
      // Ignore confetti errors
    }

    setFilterStatus('all');
    setSearchQuery('');
    showToast('🎉 Denúncia registrada! Você ganhou +50 Pontos Eco!');
    setActiveTab('map');
  };

  const startReportAnalysis = (reportId) => {
    setReports((prev) =>
      prev.map((rep) => {
        if (rep.id === reportId && rep.status === 'Pendente') {
          return {
            ...rep,
            status: 'Em análise',
            statusColor: 'tertiary'
          };
        }
        return rep;
      })
    );

    setUser((prev) => ({
      ...prev,
      ecoPoints: prev.ecoPoints + 10
    }));

    showToast('🔍 Análise iniciada! Status atualizado para Em análise (+10 Pontos Eco).');
  };

  const resolveReport = (reportId) => {
    setReports((prev) =>
      prev.map((rep) => {
        if (rep.id === reportId && rep.status !== 'Limpo') {
          return {
            ...rep,
            status: 'Limpo',
            statusColor: 'primary',
            urgency: 'Resolvido'
          };
        }
        return rep;
      })
    );

    setUser((prev) => ({
      ...prev,
      ecoPoints: prev.ecoPoints + 25,
      resolvedCount: prev.resolvedCount + 1
    }));

    showToast('✨ Status atualizado para Limpo! +25 Pontos Eco!');
  };

  const toggleReportLike = (reportId) => {
    setReports((prev) =>
      prev.map((rep) => {
        if (rep.id === reportId) {
          return {
            ...rep,
            likes: (rep.likes || 0) + 1
          };
        }
        return rep;
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        reports,
        user,
        isAuthenticated,
        activeTab,
        selectedReport,
        filterCategory,
        filterStatus,
        searchQuery,
        toastMessage,
        showNotifications,
        darkMode,
        setReports,
        setUser,
        setActiveTab,
        setSelectedReport,
        setFilterCategory,
        setFilterStatus,
        setSearchQuery,
        setShowNotifications,
        setDarkMode,
        showToast,
        login,
        logout,
        addReport,
        startReportAnalysis,
        resolveReport,
        toggleReportLike
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
