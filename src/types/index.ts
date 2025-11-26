// ===========================
// EXPLOR'ALP - Type Definitions
// ===========================

export type WeatherCondition = 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'stormy';

export interface Weather {
  condition: WeatherCondition;
  temperature: number; // en Celsius
  humidity: number; // en pourcentage
  windSpeed: number; // en km/h
  description: string;
}

export type ActivityCategory =
  | 'hiking'
  | 'skiing'
  | 'gastronomy'
  | 'heritage'
  | 'adventure'
  | 'relaxation'
  | 'culture';

export type Difficulty = 'easy' | 'moderate' | 'hard';

export interface Activity {
  id: string;
  name: string;
  category: ActivityCategory;
  description: string;
  location: string;
  duration: number; // en minutes
  difficulty: Difficulty;
  weatherDependent: boolean;
  suitableWeather: WeatherCondition[];
  imageUrl: string;
  rating: number; // 0-5
  price: number; // en euros (0 = gratuit)
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface ItineraryStep {
  activity: Activity;
  startTime: string; // format HH:mm
  endTime: string; // format HH:mm
  transportTime?: number; // temps de trajet en minutes
}

export interface Itinerary {
  id: string;
  title: string;
  description: string;
  date: string; // format ISO
  steps: ItineraryStep[];
  totalDuration: number; // en minutes
  estimatedCost: number; // en euros
  weather: Weather;
}

export interface UserPreferences {
  categories: ActivityCategory[];
  difficulty: Difficulty[];
  maxBudget?: number;
  startTime?: string; // format HH:mm
}

export interface Location {
  name: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}
