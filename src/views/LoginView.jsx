import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const LoginView = () => {
  const { login, setActiveTab } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('mariana.silva@ecodenuncia.org');
  const [name, setName] = useState('Mariana Silva');
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, name);
  };

  const handleSocialLogin = (provider) => {
    login(`${provider.toLowerCase()}@exemplo.com`, `${provider} Usuário`);
  };

  return (
    <div className="min-h-screen bg-surface dark:bg-on-surface flex flex-col items-center justify-center p-4 md:p-6 transition-colors">
      <main className="w-full max-w-md bg-surface-container-lowest dark:bg-inverse-surface rounded-3xl p-6 md:p-8 shadow-xl border border-outline-variant/30 flex flex-col items-center animate-fade-in-up">
        
        {/* Welcome Illustration */}
        <div className="w-full mb-6 relative rounded-2xl overflow-hidden bg-primary/5 flex items-center justify-center p-4">
          <div className="flex flex-col items-center text-center py-2">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-3">
              <span className="material-symbols-outlined text-4xl fill-icon">
                nest_eco_leaf
              </span>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Comunidade Sustentável
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center w-full mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-on-surface dark:text-inverse-on-surface tracking-tight">
            {isRegister ? 'Crie sua Conta' : 'Bem-vindo ao EcoDenúncia'}
          </h1>
          <p className="text-sm text-on-surface-variant dark:text-outline mt-1">
            {isRegister 
              ? 'Junte-se aos guardiões da limpeza urbana da sua cidade.' 
              : 'Juntos por uma cidade mais limpa e consciente.'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 mb-5">
          {isRegister && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-on-surface dark:text-inverse-on-surface" htmlFor="name">
                Nome Completo
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome completo"
                required
                className="w-full px-4 py-3 rounded-xl border border-outline-variant/50 bg-surface dark:bg-on-surface text-sm text-on-surface dark:text-inverse-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-on-surface-variant/40"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-on-surface dark:text-inverse-on-surface" htmlFor="email">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              required
              className="w-full px-4 py-3 rounded-xl border border-outline-variant/50 bg-surface dark:bg-on-surface text-sm text-on-surface dark:text-inverse-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-on-surface-variant/40"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-on-surface dark:text-inverse-on-surface" htmlFor="password">
              Senha
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 rounded-xl border border-outline-variant/50 bg-surface dark:bg-on-surface text-sm text-on-surface dark:text-inverse-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-on-surface-variant/40 pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {showPassword ? 'visibility' : 'visibility_off'}
                </span>
              </button>
            </div>
            {!isRegister && (
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Instruções de recuperação enviadas para o seu e-mail!'); }} className="text-xs font-medium text-primary self-end mt-1 hover:underline">
                Esqueci minha senha
              </a>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-on-primary py-3.5 rounded-xl text-sm font-bold hover:bg-surface-tint active:scale-[0.98] transition-all shadow-md mt-1 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">
              {isRegister ? 'person_add' : 'login'}
            </span>
            {isRegister ? 'Criar Conta' : 'Entrar'}
          </button>
        </form>

        {/* Divider */}
        <div className="w-full flex items-center gap-4 mb-4 opacity-70">
          <div className="flex-1 h-px bg-outline-variant/40"></div>
          <span className="text-xs font-medium text-on-surface-variant">ou entre com</span>
          <div className="flex-1 h-px bg-outline-variant/40"></div>
        </div>

        {/* Social Login */}
        <div className="w-full flex flex-col gap-2.5 mb-5">
          <button
            type="button"
            onClick={() => handleSocialLogin('Google')}
            className="w-full flex items-center justify-center gap-3 border border-outline-variant/50 bg-surface dark:bg-on-surface text-on-surface dark:text-inverse-on-surface py-3 rounded-xl text-xs font-semibold hover:bg-surface-container-low transition-colors active:scale-[0.99]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M12 5c1.54 0 2.92.57 3.99 1.5l2.97-2.97C17.15 1.83 14.74 1 12 1 7.39 1 3.44 3.61 1.5 7.42l3.66 2.84C6.04 7.32 8.78 5 12 5z" />
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.71 2.88c2.16-1.99 3.71-4.94 3.71-8.7z" />
              <path fill="#FBBC05" d="M5.16 14.74c-.23-.68-.36-1.41-.36-2.16s.13-1.48.36-2.16L1.5 7.42C.54 9.33 0 11.58 0 14s.54 4.67 1.5 6.58l3.66-2.84z" />
              <path fill="#34A853" d="M12 23c3.24 0 5.95-1.08 7.93-2.91l-3.71-2.88c-1.08.72-2.45 1.16-4.22 1.16-3.22 0-5.96-2.32-6.84-5.26L1.5 16.02C3.44 19.83 7.39 23 12 23z" />
            </svg>
            Continuar com Google
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin('Apple')}
            className="w-full flex items-center justify-center gap-3 border border-outline-variant/50 bg-surface dark:bg-on-surface text-on-surface dark:text-inverse-on-surface py-3 rounded-xl text-xs font-semibold hover:bg-surface-container-low transition-colors active:scale-[0.99]"
          >
            <span className="material-symbols-outlined text-[18px]">phone_iphone</span>
            Continuar com Apple
          </button>
        </div>

        {/* Guest Demo Login Button */}
        <button
          type="button"
          onClick={() => login('visitante@ecodenuncia.org', 'Visitante Cívico')}
          className="w-full py-2.5 rounded-xl bg-primary/10 text-primary text-xs font-bold hover:bg-primary/20 transition-all mb-4"
        >
          🚀 Entrar como Visitante (Demonstração Rápida)
        </button>

        {/* Footer */}
        <div className="text-center w-full">
          <p className="text-xs text-on-surface-variant dark:text-outline">
            {isRegister ? 'Já tem uma conta?' : 'Não tem uma conta?'}{' '}
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-primary font-bold hover:underline ml-1"
            >
              {isRegister ? 'Faça login' : 'Cadastre-se'}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
};
