import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Plus, Edit, BarChart3, User, UserPlus } from 'lucide-react';
import { Player } from '../types';

export function Admin() {
  const { currentTheme, players, setPlayers } = useApp();
  const [activeView, setActiveView] = useState<'list' | 'add' | 'stats'>('list');
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [newPlayer, setNewPlayer] = useState<Partial<Player>>({
    name: '',
    age: 0,
    gender: 'male',
    position: '',
    height: 0,
    weight: 0,
    joinDate: new Date().toISOString().split('T')[0]
  });

  const handleAddPlayer = () => {
    if (newPlayer.name && newPlayer.age && newPlayer.position) {
      const player: Player = {
        ...newPlayer,
        id: Date.now().toString(),
        stats: []
      } as Player;
      
      setPlayers([...players, player]);
      setNewPlayer({
        name: '',
        age: 0,
        gender: 'male',
        position: '',
        height: 0,
        weight: 0,
        joinDate: new Date().toISOString().split('T')[0]
      });
      setActiveView('list');
    }
  };

  const malePlayersStats = players.filter(p => p.gender === 'male');
  const femalePlayersStats = players.filter(p => p.gender === 'female');

  if (activeView === 'add') {
    return (
      <div className="space-y-8">
        <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
          <button
            onClick={() => setActiveView('list')}
            className={`${currentTheme.colors.textSecondary} hover:${currentTheme.colors.text} mb-4 transition-colors duration-200`}
          >
            ← Voltar à lista
          </button>
          <h2 className={`text-2xl font-bold ${currentTheme.colors.text} mb-6`}>Adicionar Novo Jogador</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Nome Completo</label>
              <input
                type="text"
                value={newPlayer.name}
                onChange={(e) => setNewPlayer({...newPlayer, name: e.target.value})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text} placeholder-gray-400`}
                placeholder="Digite o nome completo"
              />
            </div>
            
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Idade</label>
              <input
                type="number"
                value={newPlayer.age}
                onChange={(e) => setNewPlayer({...newPlayer, age: parseInt(e.target.value)})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text} placeholder-gray-400`}
                placeholder="Idade"
              />
            </div>
            
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Sexo</label>
              <select
                value={newPlayer.gender}
                onChange={(e) => setNewPlayer({...newPlayer, gender: e.target.value as 'male' | 'female'})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text}`}
              >
                <option value="male">Masculino</option>
                <option value="female">Feminino</option>
              </select>
            </div>
            
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Posição</label>
              <input
                type="text"
                value={newPlayer.position}
                onChange={(e) => setNewPlayer({...newPlayer, position: e.target.value})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text} placeholder-gray-400`}
                placeholder="Ex: Armador, Ala, Pivô"
              />
            </div>
            
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Altura (cm)</label>
              <input
                type="number"
                value={newPlayer.height}
                onChange={(e) => setNewPlayer({...newPlayer, height: parseInt(e.target.value)})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text} placeholder-gray-400`}
                placeholder="175"
              />
            </div>
            
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Peso (kg)</label>
              <input
                type="number"
                value={newPlayer.weight}
                onChange={(e) => setNewPlayer({...newPlayer, weight: parseInt(e.target.value)})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text} placeholder-gray-400`}
                placeholder="70"
              />
            </div>
          </div>
          
          <button
            onClick={handleAddPlayer}
            className={`mt-8 w-full bg-gradient-to-r ${currentTheme.colors.primary} text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2`}
          >
            <UserPlus size={18} />
            <span>Adicionar Jogador</span>
          </button>
        </div>
      </div>
    );
  }

  if (activeView === 'stats') {
    return (
      <div className="space-y-8">
        <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
          <button
            onClick={() => setActiveView('list')}
            className={`${currentTheme.colors.textSecondary} hover:${currentTheme.colors.text} mb-4 transition-colors duration-200`}
          >
            ← Voltar à lista
          </button>
          <h2 className={`text-2xl font-bold ${currentTheme.colors.text} mb-6`}>Estatísticas dos Jogadores</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
            <h3 className={`text-xl font-bold ${currentTheme.colors.text} mb-6`}>Time Masculino</h3>
            <div className="space-y-4">
              {malePlayersStats.map((player) => (
                <div key={player.id} className="bg-white/30 rounded-xl p-4">
                  <h4 className={`font-semibold ${currentTheme.colors.text}`}>{player.name}</h4>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">
                        {player.stats.length > 0 ? player.stats[player.stats.length - 1].averageScore : 0}
                      </p>
                      <p className={`text-sm ${currentTheme.colors.textSecondary}`}>Média</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">
                        {player.stats.length > 0 ? player.stats[player.stats.length - 1].attendance : 0}%
                      </p>
                      <p className={`text-sm ${currentTheme.colors.textSecondary}`}>Presença</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
            <h3 className={`text-xl font-bold ${currentTheme.colors.text} mb-6`}>Time Feminino</h3>
            <div className="space-y-4">
              {femalePlayersStats.map((player) => (
                <div key={player.id} className="bg-white/30 rounded-xl p-4">
                  <h4 className={`font-semibold ${currentTheme.colors.text}`}>{player.name}</h4>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">
                        {player.stats.length > 0 ? player.stats[player.stats.length - 1].averageScore : 0}
                      </p>
                      <p className={`text-sm ${currentTheme.colors.textSecondary}`}>Média</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">
                        {player.stats.length > 0 ? player.stats[player.stats.length - 1].attendance : 0}%
                      </p>
                      <p className={`text-sm ${currentTheme.colors.textSecondary}`}>Presença</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
        <div className="flex items-center justify-between">
          <h2 className={`text-2xl font-bold ${currentTheme.colors.text}`}>Gerenciar Jogadores</h2>
          <div className="flex space-x-3">
            <button
              onClick={() => setActiveView('add')}
              className={`bg-gradient-to-r ${currentTheme.colors.primary} text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 flex items-center space-x-2`}
            >
              <Plus size={18} />
              <span>Novo Jogador</span>
            </button>
            <button
              onClick={() => setActiveView('stats')}
              className={`bg-white/30 hover:bg-white/50 ${currentTheme.colors.text} px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center space-x-2`}
            >
              <BarChart3 size={18} />
              <span>Estatísticas</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
          <h3 className={`text-xl font-bold ${currentTheme.colors.text} mb-6`}>Time Masculino</h3>
          <div className="space-y-4">
            {players.filter(player => player.gender === 'male').map((player) => (
              <div key={player.id} className="bg-white/30 rounded-xl p-4 hover:bg-white/40 transition-colors duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${currentTheme.colors.primary} rounded-xl flex items-center justify-center`}>
                      <User className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className={`font-semibold ${currentTheme.colors.text}`}>{player.name}</h4>
                      <p className={`text-sm ${currentTheme.colors.textSecondary}`}>{player.position} • {player.age} anos</p>
                    </div>
                  </div>
                  <button className={`${currentTheme.colors.textSecondary} hover:${currentTheme.colors.text} transition-colors duration-200`}>
                    <Edit size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
          <h3 className={`text-xl font-bold ${currentTheme.colors.text} mb-6`}>Time Feminino</h3>
          <div className="space-y-4">
            {players.filter(player => player.gender === 'female').map((player) => (
              <div key={player.id} className="bg-white/30 rounded-xl p-4 hover:bg-white/40 transition-colors duration-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${currentTheme.colors.primary} rounded-xl flex items-center justify-center`}>
                      <User className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className={`font-semibold ${currentTheme.colors.text}`}>{player.name}</h4>
                      <p className={`text-sm ${currentTheme.colors.textSecondary}`}>{player.position} • {player.age} anos</p>
                    </div>
                  </div>
                  <button className={`${currentTheme.colors.textSecondary} hover:${currentTheme.colors.text} transition-colors duration-200`}>
                    <Edit size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}