import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Play, Clock, BarChart3, Users2 } from 'lucide-react';

export function Training() {
  const { currentTheme, exercises, setExercises, currentUser } = useApp();
  const [selectedGender, setSelectedGender] = useState<'male' | 'female'>('male');
  const [selectedType, setSelectedType] = useState<'aerobic' | 'basketball'>('basketball');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newExercise, setNewExercise] = useState<Partial<Exercise>>({
    name: '',
    description: '',
    duration: 0,
    difficulty: 'medium',
    type: 'basketball',
    gender: 'both'
  });

  const filteredExercises = exercises.filter(exercise => 
    exercise.type === selectedType && 
    (exercise.gender === selectedGender || exercise.gender === 'both')
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'from-green-500 to-green-600';
      case 'medium': return 'from-yellow-500 to-yellow-600';
      case 'hard': return 'from-red-500 to-red-600';
      default: return currentTheme.colors.primary;
    }
  };

  const handleAddExercise = () => {
    if (newExercise.name && newExercise.description && newExercise.duration) {
      const exercise: Exercise = {
        ...newExercise,
        id: Date.now().toString()
      } as Exercise;
      
      setExercises([...exercises, exercise]);
      setNewExercise({
        name: '',
        description: '',
        duration: 0,
        difficulty: 'medium',
        type: 'basketball',
        gender: 'both'
      });
      setShowAddForm(false);
    }
  };

  if (showAddForm && currentUser === 'admin') {
    return (
      <div className="space-y-8">
        <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
          <button
            onClick={() => setShowAddForm(false)}
            className={`${currentTheme.colors.textSecondary} hover:${currentTheme.colors.text} mb-4 transition-colors duration-200`}
          >
            ← Voltar aos exercícios
          </button>
          <h2 className={`text-2xl font-bold ${currentTheme.colors.text} mb-6`}>Adicionar Novo Exercício</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Nome do Exercício</label>
              <input
                type="text"
                value={newExercise.name}
                onChange={(e) => setNewExercise({...newExercise, name: e.target.value})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text} placeholder-gray-400`}
                placeholder="Digite o nome do exercício"
              />
            </div>
            
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Duração (minutos)</label>
              <input
                type="number"
                value={newExercise.duration}
                onChange={(e) => setNewExercise({...newExercise, duration: parseInt(e.target.value)})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text} placeholder-gray-400`}
                placeholder="30"
              />
            </div>
            
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Tipo</label>
              <select
                value={newExercise.type}
                onChange={(e) => setNewExercise({...newExercise, type: e.target.value as 'aerobic' | 'basketball'})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text}`}
              >
                <option value="basketball">Basquete</option>
                <option value="aerobic">Aeróbico</option>
              </select>
            </div>
            
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Dificuldade</label>
              <select
                value={newExercise.difficulty}
                onChange={(e) => setNewExercise({...newExercise, difficulty: e.target.value as 'easy' | 'medium' | 'hard'})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text}`}
              >
                <option value="easy">Fácil</option>
                <option value="medium">Médio</option>
                <option value="hard">Difícil</option>
              </select>
            </div>
            
            <div>
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Gênero</label>
              <select
                value={newExercise.gender}
                onChange={(e) => setNewExercise({...newExercise, gender: e.target.value as 'male' | 'female' | 'both'})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text}`}
              >
                <option value="both">Ambos</option>
                <option value="male">Masculino</option>
                <option value="female">Feminino</option>
              </select>
            </div>
            
            <div className="md:col-span-2">
              <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-2`}>Descrição</label>
              <textarea
                value={newExercise.description}
                onChange={(e) => setNewExercise({...newExercise, description: e.target.value})}
                className={`w-full px-4 py-3 rounded-xl ${currentTheme.colors.glass} border border-white/30 focus:outline-none focus:ring-2 focus:ring-orange-500/50 ${currentTheme.colors.text} placeholder-gray-400`}
                placeholder="Descreva o exercício..."
                rows={3}
              />
            </div>
          </div>
          
          <button
            onClick={handleAddExercise}
            className={`mt-8 w-full bg-gradient-to-r ${currentTheme.colors.primary} text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2`}
          >
            <span>Adicionar Exercício</span>
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-8">
      <div className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-2xl font-bold ${currentTheme.colors.text}`}>Centro de Treinamento</h2>
          {currentUser === 'admin' && (
            <button
              onClick={() => setShowAddForm(true)}
              className={`bg-gradient-to-r ${currentTheme.colors.primary} text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 flex items-center space-x-2`}
            >
              <span>+ Novo Exercício</span>
            </button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-3`}>Categoria</label>
            <div className="flex space-x-3">
              {[
                { value: 'male', label: 'Masculino' },
                { value: 'female', label: 'Feminino' }
              ].map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setSelectedGender(value as 'male' | 'female')}
                  className={`px-6 py-3 rounded-xl transition-all duration-300 flex-1 ${
                    selectedGender === value
                      ? `bg-gradient-to-r ${currentTheme.colors.primary} text-white shadow-lg`
                      : `bg-white/30 hover:bg-white/50 ${currentTheme.colors.text}`
                  }`}
                >
                  <Users2 size={18} className="inline mr-2" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium ${currentTheme.colors.text} mb-3`}>Tipo de Treino</label>
            <div className="flex space-x-3">
              {[
                { value: 'basketball', label: 'Basquete' },
                { value: 'aerobic', label: 'Aeróbico' }
              ].map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setSelectedType(value as 'aerobic' | 'basketball')}
                  className={`px-6 py-3 rounded-xl transition-all duration-300 flex-1 ${
                    selectedType === value
                      ? `bg-gradient-to-r ${currentTheme.colors.primary} text-white shadow-lg`
                      : `bg-white/30 hover:bg-white/50 ${currentTheme.colors.text}`
                  }`}
                >
                  {value === 'basketball' ? <Play size={18} className="inline mr-2" /> : <BarChart3 size={18} className="inline mr-2" />}
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredExercises.map((exercise) => (
          <div
            key={exercise.id}
            className={`${currentTheme.colors.glass} rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className={`text-xl font-bold ${currentTheme.colors.text} mb-2`}>{exercise.name}</h3>
                <p className={`${currentTheme.colors.textSecondary} mb-4`}>{exercise.description}</p>
              </div>
              <div className={`w-3 h-3 bg-gradient-to-r ${getDifficultyColor(exercise.difficulty)} rounded-full`}></div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className={`flex items-center space-x-2 ${currentTheme.colors.textSecondary}`}>
                  <Clock size={16} />
                  <span className="text-sm">{exercise.duration} min</span>
                </div>
                <span className={`px-3 py-1 bg-gradient-to-r ${getDifficultyColor(exercise.difficulty)} text-white text-xs rounded-full font-medium`}>
                  {exercise.difficulty === 'easy' ? 'Fácil' : exercise.difficulty === 'medium' ? 'Médio' : 'Difícil'}
                </span>
              </div>
            </div>

            <button className={`w-full bg-gradient-to-r ${currentTheme.colors.primary} text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2`}>
              <Play size={18} />
              <span>Iniciar Exercício</span>
            </button>
          </div>
        ))}
      </div>

      {filteredExercises.length === 0 && (
        <div className={`${currentTheme.colors.glass} rounded-2xl p-12 shadow-xl text-center`}>
          <p className={`${currentTheme.colors.textSecondary} text-lg`}>Nenhum exercício encontrado para os filtros selecionados.</p>
        </div>
      )}
    </div>
  );
}