import React from 'react';
import { useApp, themes } from '../contexts/AppContext';
import { Palette, Check } from 'lucide-react';
import { useState } from 'react';

export function Settings() {
  const { currentTheme, setCurrentTheme } = useApp();
  const [isDarkMode, setIsDarkMode] = useState(currentTheme.isDark);

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    
    // Find corresponding theme
    const currentThemeBase = currentTheme.id.replace('-dark', '');
    const targetThemeId = newDarkMode ? `${currentThemeBase}-dark` : currentThemeBase;
    const targetTheme = themes.find(theme => theme.id === targetThemeId);
    
    if (targetTheme) {
      setCurrentTheme(targetTheme);
    }
  };

  return (
    <div className="space-y-8">
      <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
        <h2 className={`text-2xl font-bold ${currentTheme.colors.text} mb-2`}>Configurações</h2>
        <p className={currentTheme.colors.textSecondary}>Personalize a aparência do sistema</p>
      </div>

      <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
        <h3 className={`text-xl font-bold ${currentTheme.colors.text} mb-6 flex items-center space-x-2`}>
          <Palette size={24} />
          <span>Temas de Cores</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {themes.filter(theme => theme.isDark === isDarkMode).map((theme) => (
            <div
              key={theme.id}
              className={`relative cursor-pointer transition-all duration-300 ${
                currentTheme.id === theme.id ? 'transform scale-105' : 'hover:scale-102'
              }`}
              onClick={() => setCurrentTheme(theme)}
            >
              <div className={`${theme.colors.glass} rounded-2xl p-6 shadow-lg border-2 ${
                currentTheme.id === theme.id ? 'border-white/50' : 'border-transparent'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <h4 className={`font-bold ${currentTheme.colors.text}`}>{theme.name}</h4>
                  {currentTheme.id === theme.id && (
                    <div className={`w-6 h-6 bg-gradient-to-r ${theme.colors.primary} rounded-full flex items-center justify-center`}>
                      <Check className="text-white" size={16} />
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-2 mb-4">
                  <div className={`w-8 h-8 bg-gradient-to-r ${theme.colors.primary} rounded-lg shadow-sm`}></div>
                  <div className={`w-8 h-8 bg-gradient-to-r ${theme.colors.accent} rounded-lg shadow-sm`}></div>
                  <div className={`w-8 h-8 bg-gradient-to-r ${theme.colors.secondary} rounded-lg shadow-sm`}></div>
                </div>
                
                <div className="space-y-2">
                  <div className="h-2 bg-white/40 rounded-full"></div>
                  <div className="h-2 bg-white/30 rounded-full w-3/4"></div>
                  <div className="h-2 bg-white/20 rounded-full w-1/2"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
        <h3 className={`text-xl font-bold ${currentTheme.colors.text} mb-6`}>Outras Configurações</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/30 rounded-xl">
            <div>
              <h4 className={`font-medium ${currentTheme.colors.text}`}>Modo Escuro</h4>
              <p className={`text-sm ${currentTheme.colors.textSecondary}`}>Alternar entre tema claro e escuro</p>
            </div>
            <button 
              onClick={toggleDarkMode}
              className={`w-12 h-6 rounded-full relative transition-all duration-300 ${
                isDarkMode ? `bg-gradient-to-r ${currentTheme.colors.primary}` : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm transition-all duration-300 ${
                isDarkMode ? 'right-0.5' : 'left-0.5'
              }`}></div>
            </button>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-white/30 rounded-xl">
            <div>
              <h4 className={`font-medium ${currentTheme.colors.text}`}>Notificações</h4>
              <p className={`text-sm ${currentTheme.colors.textSecondary}`}>Receber notificações sobre treinos e jogos</p>
            </div>
            <button className={`w-12 h-6 bg-gradient-to-r ${currentTheme.colors.primary} rounded-full relative transition-all duration-300`}>
              <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}