// ===========================
// EXPLOR'ALP - Mock Data
// ===========================

import type { Activity, Itinerary, Weather } from '../types';

// Mock Weather Data
export const mockWeather: Weather = {
  condition: 'sunny',
  temperature: 18,
  humidity: 45,
  windSpeed: 12,
  description: 'Beau temps ensoleillé, idéal pour les activités en extérieur'
};

// Mock Activities Data
export const mockActivities: Activity[] = [
  {
    id: 'act-1',
    name: 'Randonnée au Col de la Vanoise',
    category: 'hiking',
    description: 'Magnifique randonnée offrant une vue panoramique sur les sommets de la Vanoise. Parcours accessible avec des paysages alpins à couper le souffle.',
    location: 'Parc National de la Vanoise',
    duration: 240,
    difficulty: 'moderate',
    weatherDependent: true,
    suitableWeather: ['sunny', 'cloudy'],
    imageUrl: '/images/hiking-vanoise.jpg',
    rating: 4.8,
    price: 0,
    coordinates: { lat: 45.2833, lng: 6.7167 }
  },
  {
    id: 'act-2',
    name: 'Dégustation de Fromages Savoyards',
    category: 'gastronomy',
    description: 'Découvrez les saveurs authentiques de la Savoie avec une dégustation de fromages locaux : Beaufort, Reblochon, Tomme de Savoie.',
    location: 'Fromagerie du Val Cenis',
    duration: 90,
    difficulty: 'easy',
    weatherDependent: false,
    suitableWeather: ['sunny', 'cloudy', 'rainy', 'snowy'],
    imageUrl: '/images/cheese-tasting.jpg',
    rating: 4.6,
    price: 15,
    coordinates: { lat: 45.2500, lng: 6.8000 }
  },
  {
    id: 'act-3',
    name: 'Visite du Fort du Télégraphe',
    category: 'heritage',
    description: 'Explorez ce fort historique du 19ème siècle, témoin de l\'histoire militaire des Alpes. Vue imprenable sur la vallée de la Maurienne.',
    location: 'Col du Télégraphe',
    duration: 120,
    difficulty: 'easy',
    weatherDependent: false,
    suitableWeather: ['sunny', 'cloudy', 'rainy'],
    imageUrl: '/images/fort-telegraphe.jpg',
    rating: 4.3,
    price: 8,
    coordinates: { lat: 45.2167, lng: 6.4500 }
  },
  {
    id: 'act-4',
    name: 'Via Ferrata de la Norma',
    category: 'adventure',
    description: 'Parcours de via ferrata spectaculaire pour les amateurs de sensations fortes. Équipement fourni, encadrement professionnel.',
    location: 'La Norma',
    duration: 180,
    difficulty: 'hard',
    weatherDependent: true,
    suitableWeather: ['sunny', 'cloudy'],
    imageUrl: '/images/via-ferrata.jpg',
    rating: 4.9,
    price: 45,
    coordinates: { lat: 45.2333, lng: 6.7500 }
  },
  {
    id: 'act-5',
    name: 'Spa & Détente aux Thermes',
    category: 'relaxation',
    description: 'Moment de détente dans les eaux thermales naturelles. Piscines chauffées, saunas et soins bien-être disponibles.',
    location: 'Thermes de Modane',
    duration: 150,
    difficulty: 'easy',
    weatherDependent: false,
    suitableWeather: ['sunny', 'cloudy', 'rainy', 'snowy', 'stormy'],
    imageUrl: '/images/spa-thermes.jpg',
    rating: 4.5,
    price: 35,
    coordinates: { lat: 45.1833, lng: 6.6500 }
  },
  {
    id: 'act-6',
    name: 'Descente en VTT - Piste Bleue',
    category: 'adventure',
    description: 'Parcours VTT de descente adapté aux niveaux intermédiaires. Location de vélos et équipements sur place.',
    location: 'Valfréjus Bike Park',
    duration: 120,
    difficulty: 'moderate',
    weatherDependent: true,
    suitableWeather: ['sunny', 'cloudy'],
    imageUrl: '/images/vtt-descent.jpg',
    rating: 4.4,
    price: 25,
    coordinates: { lat: 45.2000, lng: 6.7000 }
  },
  {
    id: 'act-7',
    name: 'Restaurant Le Refuge Alpin',
    category: 'gastronomy',
    description: 'Cuisine traditionnelle savoyarde dans un cadre authentique. Spécialités : fondue, tartiflette, diots au vin blanc.',
    location: 'Centre-ville Modane',
    duration: 90,
    difficulty: 'easy',
    weatherDependent: false,
    suitableWeather: ['sunny', 'cloudy', 'rainy', 'snowy', 'stormy'],
    imageUrl: '/images/restaurant-refuge.jpg',
    rating: 4.7,
    price: 30,
    coordinates: { lat: 45.1750, lng: 6.6550 }
  },
  {
    id: 'act-8',
    name: 'Musée de la Résistance',
    category: 'culture',
    description: 'Découvrez l\'histoire de la Résistance en Maurienne pendant la Seconde Guerre mondiale à travers des témoignages et objets d\'époque.',
    location: 'Modane',
    duration: 75,
    difficulty: 'easy',
    weatherDependent: false,
    suitableWeather: ['sunny', 'cloudy', 'rainy', 'snowy', 'stormy'],
    imageUrl: '/images/musee-resistance.jpg',
    rating: 4.2,
    price: 6,
    coordinates: { lat: 45.1800, lng: 6.6600 }
  },
  {
    id: 'act-9',
    name: 'Randonnée Lac de la Madeleine',
    category: 'hiking',
    description: 'Randonnée familiale vers un lac d\'altitude magnifique. Pique-nique possible au bord de l\'eau.',
    location: 'Vallée de la Clarée',
    duration: 180,
    difficulty: 'easy',
    weatherDependent: true,
    suitableWeather: ['sunny', 'cloudy'],
    imageUrl: '/images/lac-madeleine.jpg',
    rating: 4.6,
    price: 0,
    coordinates: { lat: 45.2500, lng: 6.7800 }
  },
  {
    id: 'act-10',
    name: 'Parapente Découverte',
    category: 'adventure',
    description: 'Vol en parapente biplace avec moniteur diplômé. Survolez les sommets alpins pour une expérience inoubliable.',
    location: 'Aussois',
    duration: 60,
    difficulty: 'moderate',
    weatherDependent: true,
    suitableWeather: ['sunny'],
    imageUrl: '/images/parapente.jpg',
    rating: 5.0,
    price: 95,
    coordinates: { lat: 45.2300, lng: 6.7400 }
  }
];

// Mock Itinerary
export const mockItinerary: Itinerary = {
  id: 'itin-1',
  title: 'Journée Découverte Alpine',
  description: 'Une journée parfaite mêlant nature, culture et gastronomie dans la vallée de la Maurienne',
  date: new Date().toISOString(),
  steps: [
    {
      activity: mockActivities[0], // Randonnée
      startTime: '09:00',
      endTime: '13:00',
      transportTime: 20
    },
    {
      activity: mockActivities[1], // Dégustation fromages
      startTime: '13:30',
      endTime: '15:00',
      transportTime: 15
    },
    {
      activity: mockActivities[2], // Fort du Télégraphe
      startTime: '15:30',
      endTime: '17:30',
      transportTime: 25
    },
    {
      activity: mockActivities[6], // Restaurant
      startTime: '18:00',
      endTime: '19:30',
      transportTime: 0
    }
  ],
  totalDuration: 630,
  estimatedCost: 53,
  weather: mockWeather
};

// Helper function to get activities by category
export const getActivitiesByCategory = (category: string): Activity[] => {
  return mockActivities.filter(activity => activity.category === category);
};

// Helper function to get activities suitable for current weather
export const getActivitiesForWeather = (weather: Weather): Activity[] => {
  return mockActivities.filter(activity =>
    activity.suitableWeather.includes(weather.condition)
  );
};

// Helper function to get activities by difficulty
export const getActivitiesByDifficulty = (difficulty: string): Activity[] => {
  return mockActivities.filter(activity => activity.difficulty === difficulty);
};
