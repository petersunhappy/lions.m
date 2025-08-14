import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { LogIn, User, Lock, Shield } from 'lucide-react';

export function Login() {
  const { currentTheme, setIsLoggedIn, setCurrentUser } = useApp();
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
    userType: 'admin' as 'admin' | 'player'
  });
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Credenciais de demonstração
    const validCredentials = {
      admin: { username: 'admin', password: 'lions2024' },
      player: { username: 'jogador', password: 'lions123' }
    };

    const credentials = validCredentials[loginData.userType];
    
    if (loginData.username === credentials.username && loginData.password === credentials.password) {
      setIsLoggedIn(true);
      setCurrentUser(loginData.userType);
    } else {
      setError('Usuário ou senha incorretos');
    }
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${currentTheme.colors.background} flex items-center justify-center px-4`}>
      <div className={`${currentTheme.colors.glass} rounded-2xl p-8 shadow-2xl w-full max-w-md`}>
        <div className="text-center mb-8">
          <div className={`w-16 h-16 bg-gradient-to-br ${currentTheme.colors.primary} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
            <span className="text-white font-bold text-2xl">L</span>
          </div>
          <h1 className={`text-2xl font-bold ${currentTheme.colors.text} mb-2`}>Lions IAESC</h1>
          <p className={`${currentTheme.colors.textSecondary}`}>Seleção de Basquete</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>
              Tipo de Usuário
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'admin', label: 'Administrador', icon: Shield },
                { value: 'player', label: 'Jogador', icon: User }
              ].map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setLoginData({...loginData, userType: value as 'admin' | 'player'})}
                  className={`p-3 rounded-xl transition-all duration-300 flex flex-col items-center space-y-2 ${
                    loginData.userType === value
                      ? `bg-gradient-to-r ${currentTheme.colors.primary} text-white shadow-lg`
                      : `${currentTheme.colors.glass} ${currentTheme.colors.text} hover:bg-white/30`
                  }`}
                >
                  <Icon size={20} />
                  <span className="text-sm font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>
              Usuário
            </label>
            <div className="relative">
              <User className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${currentTheme.colors.textSecondary}`} size={18} />
              <input
                type="text"
                value={loginData.username}
                onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                className={`w-full pl-10 pr-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text} placeholder-gray-400`}
                placeholder="Digite seu usuário"
                required
              />
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>
              Senha
            </label>
            <div className="relative">
              <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${currentTheme.colors.textSecondary}`} size={18} />
              <input
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                className={`w-full pl-10 pr-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text} placeholder-gray-400`}
                placeholder="Digite sua senha"
                required
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/30 rounded-xl p-3">
              <p className="text-red-400 text-sm text-center">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className={`w-full bg-gradient-to-r ${currentTheme.colors.primary} text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2`}
          >
            <LogIn size={18} />
            <span>Entrar</span>
          </button>
        </form>

        <div className={`mt-6 p-4 ${currentTheme.colors.glass} rounded-xl`}>
          <p className={`text-sm ${currentTheme.colors.textSecondary} mb-2`}>Credenciais de demonstração:</p>
          <div className="space-y-1 text-xs">
            <p className={currentTheme.colors.textSecondary}>Admin: admin / lions2024</p>
            <p className={currentTheme.colors.textSecondary}>Jogador: jogador / lions123</p>
          </div>
        </div>
      </div>
    </div>
  );
}