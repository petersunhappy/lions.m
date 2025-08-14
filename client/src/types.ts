export interface Player {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female';
  position: string;
  height: number;
  weight: number;
  joinDate: string;
  stats: {
    month: string;
    trainingSessions: number;
    averageScore: number;
    improvements: number;
    attendance: number;
  }[];
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  duration: number;
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'aerobic' | 'basketball';
  gender: 'male' | 'female' | 'both';
}

export interface Photo {
  id: string;
  url: string;
  title: string;
  date: string;
  albumId: string;
}

export interface Album {
  id: string;
  name: string;
  description: string;
  coverPhoto: string;
  date: string;
  photos: Photo[];
}

export interface Theme {
  id: string;
  name: string;
  isDark: boolean;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    glass: string;
    text: string;
    textSecondary: string;
  };
}