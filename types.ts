export interface StatMetric {
  subject: string;
  A: number;
  fullMark: number;
}

export interface CareerEvent {
  year: string;
  club: string;
  description: string;
  type: 'transfer' | 'award' | 'milestone';
}

export interface Testimonial {
  text: string;
  author: string;
  role: string;
}

export interface PlayerData {
  name: string;
  number: number;
  position: string;
  club: string;
  country: string;
  height: string;
  weight: string;
  foot: 'Right' | 'Left' | 'Both';
  stats: {
    matches: number;
    goals: number;
    assists: number;
    passAccuracy: number;
  };
}