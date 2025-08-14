import React from 'react';
import { useApp } from '../contexts/AppContext';
import { Users, Trophy, Calendar, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const { currentTheme, players } = useApp();

  const stats = [
    { 
      label: 'Jogadores Ativos', 
      value: players.length, 
      icon: Users,
      color: 'from-blue-500 to-blue-600'
    },
    { 
      label: 'Treinos este Mês', 
      value: 24, 
      icon: Calendar,
      color: 'from-green-500 to-green-600'
    },
    { 
      label: 'Média de Aproveitamento', 
      value: '86%', 
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600'
    },
    { 
      label: 'Próximo Jogo', 
      value: '5 dias', 
      icon: Trophy,
      color: currentTheme.colors.primary
    }
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className={`${currentTheme.colors.textSecondary} text-sm font-medium`}>{stat.label}</p>
                <p className={`text-3xl font-bold ${currentTheme.colors.text} mt-2`}>{stat.value}</p>
              </div>
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                <stat.icon className="text-white" size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
          <h3 className={`text-xl font-bold ${currentTheme.colors.text} mb-6`}>Próximos Treinos</h3>
          <div className="space-y-4">
            {['Segunda - Treino Masculino', 'Terça - Treino Feminino', 'Quarta - Treino Conjunto'].map((training, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-white/30 rounded-xl">
                <span className={`font-medium ${currentTheme.colors.text}`}>{training}</span>
                <span className={`text-sm ${currentTheme.colors.textSecondary}`}>19:00</span>
              </div>
            ))}
          </div>
        </div>

        <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
          <h3 className={`text-xl font-bold ${currentTheme.colors.text} mb-6`}>Últimas Conquistas</h3>
          <div className="space-y-4">
            {[
              { title: '2º Lugar - Regional 2024', date: 'Fev 2024' },
              { title: '1º Lugar - Intermunicipal', date: 'Jan 2024' },
              { title: 'Melhor Defesa - Liga Jovem', date: 'Dez 2023' }
            ].map((achievement, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 bg-white/30 rounded-xl">
                <div className={`w-10 h-10 bg-gradient-to-br ${currentTheme.colors.accent} rounded-lg flex items-center justify-center`}>
                  <Trophy className="text-white" size={20} />
                </div>
                <div>
                  <p className={`font-medium ${currentTheme.colors.text}`}>{achievement.title}</p>
                  <p className={`text-sm ${currentTheme.colors.textSecondary}`}>{achievement.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}