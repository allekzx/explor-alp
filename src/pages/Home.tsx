import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ActivityCard from '../components/ActivityCard';
import Header from '../components/Header';
import LocationModal from '../components/LocationModal';
import MapView from '../components/MapView';
import WeatherCard from '../components/WeatherCard';
import { mockActivities, mockWeather } from '../data/mockData';
import type { ActivityCategory } from '../types';

const categories: { id: ActivityCategory; label: string; icon: string }[] = [
  { id: 'hiking', label: 'Randonnée', icon: '🥾' },
  { id: 'gastronomy', label: 'Gastronomie', icon: '🍽️' },
  { id: 'heritage', label: 'Patrimoine', icon: '🏛️' },
  { id: 'adventure', label: 'Aventure', icon: '🧗' },
  { id: 'relaxation', label: 'Détente', icon: '🧘' },
  { id: 'culture', label: 'Culture', icon: '🎭' },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory | 'all'>('all');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [currentLocation, setCurrentLocation] = useState('Modane');
  const [mapCenter, setMapCenter] = useState<[number, number]>([45.1833, 6.6500]); // Modane par défaut
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const navigate = useNavigate();

  const filteredActivities = selectedCategory === 'all'
    ? mockActivities
    : mockActivities.filter(activity => activity.category === selectedCategory);

  const handleActivityClick = (activityId: string) => {
    navigate(`/activity/${activityId}`);
  };

  const handleLocationChange = (location: string, coordinates: { lat: number; lng: number }) => {
    setCurrentLocation(location);
    setMapCenter([coordinates.lat, coordinates.lng]);
  };

  return (
    <>
      <Header
        location={currentLocation}
        onLocationClick={() => setIsLocationModalOpen(true)}
      />

      <main className="main-content">
        <div className="container">
          {/* Weather Section */}
          <WeatherCard weather={mockWeather} />

          {/* CTA Section */}
          <section className="cta-section glass-card" style={{ marginBottom: '2rem' }}>
            <div className="cta-content">
              <h2 className="cta-title">Prêt pour l'aventure ?</h2>
              <p className="cta-description">
                Laissez Explor'Alp créer votre itinéraire personnalisé en fonction de vos préférences et de la météo
              </p>
              <button
                className="btn btn-primary btn-lg"
                onClick={() => navigate('/create-itinerary')}
              >
                <span>Générer mon itinéraire</span>
                <span>✨</span>
              </button>
            </div>
          </section>

          {/* Category Filter */}
          <section className="category-section">
            <h2 className="section-title">Découvrez nos activités</h2>
            <div className="category-filters">
              <button
                className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                <span className="category-icon">🌟</span>
                <span className="category-label">Toutes</span>
              </button>
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-label">{category.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Activities Grid */}
          <section className="activities-section">
            <div className="activities-header">
              <h3 className="activities-title">
                {selectedCategory === 'all'
                  ? `${filteredActivities.length} activités disponibles`
                  : `${filteredActivities.length} ${categories.find(c => c.id === selectedCategory)?.label.toLowerCase()}`
                }
              </h3>

              {/* View Toggle */}
              <div className="view-toggle">
                <button
                  className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  aria-label="Vue liste"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="5" width="18" height="4" rx="1" fill="currentColor" />
                    <rect x="3" y="10" width="18" height="4" rx="1" fill="currentColor" />
                    <rect x="3" y="15" width="18" height="4" rx="1" fill="currentColor" />
                  </svg>
                </button>
                <button
                  className={`toggle-btn ${viewMode === 'map' ? 'active' : ''}`}
                  onClick={() => setViewMode('map')}
                  aria-label="Vue carte"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 2L3 6V20L9 16L15 20L21 16V2L15 6L9 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Map View */}
            {viewMode === 'map' && (
              <MapView activities={filteredActivities} center={mapCenter} />
            )}

            {/* List View */}
            {viewMode === 'list' && (
              <>
                <div className="activities-grid">
                  {filteredActivities.map(activity => (
                    <ActivityCard
                      key={activity.id}
                      activity={activity}
                      onClick={() => handleActivityClick(activity.id)}
                    />
                  ))}
                </div>

                {filteredActivities.length === 0 && (
                  <div className="empty-state">
                    <span className="empty-icon">🔍</span>
                    <p className="empty-text">Aucune activité trouvée pour cette catégorie</p>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button className="nav-item active">
          <span className="nav-icon">🏠</span>
          <span className="nav-label">Accueil</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon">🗺️</span>
          <span className="nav-label">Itinéraire</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon">❤️</span>
          <span className="nav-label">Favoris</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon">⚙️</span>
          <span className="nav-label">Profil</span>
        </button>
      </nav>

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        onSelectLocation={handleLocationChange}
        currentLocation={currentLocation}
      />
    </>
  );
}
