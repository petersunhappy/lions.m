import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Home, Dumbbell, Camera, Users, Settings, LogOut } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const { currentTheme, setIsLoggedIn, setCurrentUser, currentUser } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'training', label: 'Treinos', icon: Dumbbell },
    { id: 'gallery', label: 'Galeria', icon: Camera },
    ...(currentUser === 'admin' ? [{ id: 'admin', label: 'Admin', icon: Users }] : []),
    { id: 'settings', label: 'Configurações', icon: Settings },
  ];

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setActiveTab('dashboard');
  };
  return (
    <nav className={`${currentTheme.colors.glass} rounded-2xl p-6 mb-8 shadow-xl`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 bg-gradient-to-br ${currentTheme.colors.primary} rounded-xl flex items-center justify-center shadow-lg`}>
            <span className="text-white font-bold text-xl">L</span>
          </div>
          <div>
            <h1 className={`text-2xl font-bold ${currentTheme.colors.text}`}>Lions IAESC</h1>
            <p className={currentTheme.colors.textSecondary}>Seleção de Basquete</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`px-6 py-3 rounded-xl transition-all duration-300 flex items-center space-x-2 ${
                activeTab === id
                  ? `bg-gradient-to-r ${currentTheme.colors.primary} text-white shadow-lg transform scale-105`
                  : `hover:bg-white/30 ${currentTheme.colors.text}`
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{label}</span>
            </button>
          ))}
          
          <button
            onClick={handleLogout}
            className={`px-4 py-3 rounded-xl transition-all duration-300 flex items-center space-x-2 hover:bg-red-500/20 ${currentTheme.colors.text} hover:text-red-400`}
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}