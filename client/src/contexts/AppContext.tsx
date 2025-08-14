import React, { , useState, createContext, useContext, ReactNode, useEffect} from 'react';
import { Player, Exercise, Album, Theme } from '../types';

interface AppContextType {
  currentTheme: Theme;
  setCurrentTheme: (theme: Theme) => void;
  players: Player[];
  setPlayers: (players: Player[]) => void;
  exercises: Exercise[];
  setExercises: (exercises: Exercise[]) => void;
  albums: Album[];
  currentUser: 'admin' | 'player' | null;
  setCurrentUser: (user: 'admin' | 'player' | null) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (loggedIn: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const themes: Theme[] = [
  {
    id: 'lions',
    name: 'Lions Original',
    isDark: false,
    colors: {
      primary: 'from-orange-500 to-orange-600',
      secondary: 'from-white to-gray-100',
      accent: 'from-orange-400 to-yellow-500',
      background: 'from-orange-50 to-white',
      glass: 'bg-white/20 backdrop-blur-lg border border-white/30',
      text: 'text-gray-800',
      textSecondary: 'text-gray-600'
    }
  },
  {
    id: 'ocean',
    name: 'Ocean Blue',
    isDark: false,
    colors: {
      primary: 'from-blue-500 to-blue-600',
      secondary: 'from-cyan-100 to-blue-100',
      accent: 'from-cyan-400 to-blue-500',
      background: 'from-blue-50 to-cyan-50',
      glass: 'bg-blue-500/20 backdrop-blur-lg border border-blue-300/30',
      text: 'text-gray-800',
      textSecondary: 'text-gray-600'
    }
  },
  {
    id: 'forest',
    name: 'Forest Green',
    isDark: false,
    colors: {
      primary: 'from-green-500 to-green-600',
      secondary: 'from-green-100 to-emerald-100',
      accent: 'from-emerald-400 to-green-500',
      background: 'from-green-50 to-emerald-50',
      glass: 'bg-green-500/20 backdrop-blur-lg border border-green-300/30',
      text: 'text-gray-800',
      textSecondary: 'text-gray-600'
    }
  },
  {
    id: 'sunset',
    name: 'Sunset Purple',
    isDark: false,
    colors: {
      primary: 'from-purple-500 to-pink-500',
      secondary: 'from-purple-100 to-pink-100',
      accent: 'from-pink-400 to-purple-500',
      background: 'from-purple-50 to-pink-50',
      glass: 'bg-purple-500/20 backdrop-blur-lg border border-purple-300/30',
      text: 'text-gray-800',
      textSecondary: 'text-gray-600'
    }
  },
  {
    id: 'lions-dark',
    name: 'Lions Dark',
    isDark: true,
    colors: {
      primary: 'from-orange-500 to-orange-600',
      secondary: 'from-gray-800 to-gray-700',
      accent: 'from-orange-400 to-yellow-500',
      background: 'from-gray-900 to-gray-800',
      glass: 'bg-gray-800/40 backdrop-blur-lg border border-gray-700/50',
      text: 'text-white',
      textSecondary: 'text-gray-300'
    }
  },
  {
    id: 'ocean-dark',
    name: 'Ocean Dark',
    isDark: true,
    colors: {
      primary: 'from-blue-500 to-blue-600',
      secondary: 'from-gray-800 to-gray-700',
      accent: 'from-cyan-400 to-blue-500',
      background: 'from-gray-900 to-blue-900',
      glass: 'bg-gray-800/40 backdrop-blur-lg border border-blue-700/30',
      text: 'text-white',
      textSecondary: 'text-gray-300'
    }
  }
];

const mockPlayers: Player[] = [
  {
    id: '1',
    name: 'João Silva',
    age: 18,
    gender: 'male',
    position: 'Armador',
    height: 175,
    weight: 70,
    joinDate: '2024-01-15',
    stats: [
      { month: 'Janeiro', trainingSessions: 12, averageScore: 85, improvements: 15, attendance: 92 },
      { month: 'Fevereiro', trainingSessions: 14, averageScore: 88, improvements: 18, attendance: 95 },
    ]
  },
  {
    id: '2',
    name: 'Maria Santos',
    age: 17,
    gender: 'female',
    position: 'Ala',
    height: 168,
    weight: 60,
    joinDate: '2024-01-20',
    stats: [
      { month: 'Janeiro', trainingSessions: 13, averageScore: 82, improvements: 20, attendance: 88 },
      { month: 'Fevereiro', trainingSessions: 15, averageScore: 87, improvements: 22, attendance: 93 },
    ]
  }
];

const mockExercises: Exercise[] = [
  {
    id: '1',
    name: 'Corrida de Resistência',
    description: 'Corrida contínua para desenvolvimento cardiovascular',
    duration: 30,
    difficulty: 'medium',
    type: 'aerobic',
    gender: 'both'
  },
  {
    id: '2',
    name: 'Dribles em Cone',
    description: 'Exercício de agilidade com dribles entre cones',
    duration: 15,
    difficulty: 'medium',
    type: 'basketball',
    gender: 'both'
  },
  {
    id: '3',
    name: 'Arremesso Livre',
    description: 'Prática de arremessos livres para precisão',
    duration: 20,
    difficulty: 'easy',
    type: 'basketball',
    gender: 'both'
  }
];

const mockAlbums: Album[] = [
  {
    id: '1',
    name: 'Campeonato Regional 2024',
    description: 'Fotos do campeonato regional onde conquistamos o 2º lugar',
    coverPhoto: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg',
    date: '2024-02-15',
    photos: [
      {
        id: '1',
        url: 'https://images.pexels.com/photos/1752757/pexels-photo-1752757.jpeg',
        title: 'Time reunido antes do jogo',
        date: '2024-02-15',
        albumId: '1'
      },
      {
        id: '2',
        url: 'https://images.pexels.com/photos/1544794/pexels-photo-1544794.jpeg',
        title: 'Momento da vitória',
        date: '2024-02-15',
        albumId: '1'
      }
    ]
  }
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0]);
  const [players, setPlayers] = useState<Player[]>(mockPlayers);
  const [exercises, setExercises] = useState<Exercise[]>(mockExercises);
  const [currentUser, setCurrentUser] = useState<'admin' | 'player' | null>('admin');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  return (
    <AppContext.Provider value={{
      currentTheme,
      setCurrentTheme,
      players,
      setPlayers,
      exercises,
      setExercises,
      albums: mockAlbums,
      currentUser,
      setCurrentUser,
      isLoggedIn,
      setIsLoggedIn
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
type Theme = {
  colors: {
    background: string;
    primary: string;
    secondary: string;
  };
};

type AppContextType = {
  isLoggedIn: boolean;
  login: (remember?: boolean) => void;
  logout: () => void;
  currentTheme: Theme;
};

const defaultTheme: Theme = {
  colors: {
    background: "from-gray-50 to-gray-100",
    primary: "blue-500",
    secondary: "green-500",
  },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<Theme>(defaultTheme);

  // Tenta recuperar login do localStorage (Lembre de mim)
  useEffect(() => {
    const remembered = localStorage.getItem("rememberMe");
    if (remembered === "true") setIsLoggedIn(true);
  }, []);

  const login = (remember: boolean = false) => {
    setIsLoggedIn(true);
    if (remember) localStorage.setItem("rememberMe", "true");
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("rememberMe");
  };

  return (
    <AppContext.Provider value={{ isLoggedIn, login, logout, currentTheme }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp deve ser usado dentro de AppProvider");
  }
  return context;
}
export { themes };