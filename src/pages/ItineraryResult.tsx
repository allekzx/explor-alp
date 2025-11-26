import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddActivityModal from '../components/AddActivityModal';
import LocationModal from '../components/LocationModal';
import MapView from '../components/MapView';
import { mockActivities as allMockActivities } from '../data/mockData';
import type { Activity } from '../types';
import './ItineraryResult.css';

// Types for stored preferences
interface Preferences {
  duration: string;
  categories: string[];
  difficulties: string[];
  budget: number;
}

interface ItineraryItem extends Activity {
  startTime: string;
}

// Coordinates for locations
const locationCoordinates: Record<string, [number, number]> = {
  'Modane': [45.2000, 6.6667],
  'Val Cenis': [45.2833, 6.9000],
  'Valloire': [45.1667, 6.4167],
  'Saint-Jean-de-Maurienne': [45.2750, 6.3500],
  'Bonneval-sur-Arc': [45.3700, 7.0467]
};

export default function ItineraryResult() {
  const navigate = useNavigate();
  const [prefs, setPrefs] = useState<Preferences | null>(null);
  const [itineraryItems, setItineraryItems] = useState<ItineraryItem[]>([]);

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [currentLocation, setCurrentLocation] = useState('Modane');
  const [mapCenter, setMapCenter] = useState<[number, number]>([45.2000, 6.6667]);
  const [isValidated, setIsValidated] = useState(false);

  // Load preferences from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('itineraryPreferences');
    if (stored) {
      const parsed: Preferences = JSON.parse(stored);
      setPrefs(parsed);

      // Filter mock activities based on user choices
      const filtered = allMockActivities.filter(
        (a) =>
          (parsed.categories.length === 0 || parsed.categories.includes(a.category)) &&
          (parsed.difficulties.length === 0 || parsed.difficulties.includes(a.difficulty))
      );

      // Take a subset to match "duration" roughly (just taking first 4 for demo)
      const selected = filtered.slice(0, 4);

      // Assign fake times for the demo
      const itemsWithTimes = selected.map((act, index) => {
        const startHour = 9 + (index * 2.5); // Spread out every 2.5 hours
        const hour = Math.floor(startHour);
        const minute = (startHour % 1) * 60;
        return {
          ...act,
          startTime: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
        };
      });

      setItineraryItems(itemsWithTimes);
    } else {
      // No preferences – redirect back to builder
      navigate('/');
    }
  }, [navigate]);

  const handleRemoveItem = (id: string) => {
    setItineraryItems(prev => prev.filter(item => item.id !== id));
  };

  const handleMoveItem = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === itineraryItems.length - 1) return;

    const newItems = [...itineraryItems];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    // Swap
    [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];

    // Recalculate times
    const reorderedWithTimes = newItems.map((item, idx) => {
      const startHour = 9 + (idx * 2.5);
      const hour = Math.floor(startHour);
      const minute = (startHour % 1) * 60;
      return {
        ...item,
        startTime: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
      };
    });

    setItineraryItems(reorderedWithTimes);
  };

  const handleAddActivity = (activity: Activity) => {
    const newItems = [...itineraryItems, { ...activity, startTime: '00:00' }];

    // Recalculate times
    const reorderedWithTimes = newItems.map((item, idx) => {
      const startHour = 9 + (idx * 2.5);
      const hour = Math.floor(startHour);
      const minute = (startHour % 1) * 60;
      return {
        ...item,
        startTime: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
      };
    });

    setItineraryItems(reorderedWithTimes);
    // No longer opening location modal automatically
  };

  const handleLocationChange = (location: string) => {
    setCurrentLocation(location);
    const coords = locationCoordinates[location];
    if (coords) {
      setMapCenter(coords);
    }
  };

  const handleValidation = () => {
    setIsValidated(true);
    // In a real app, this would save to backend
  };

  // Filter out activities that are already in the itinerary
  const availableActivities = allMockActivities.filter(
    a => !itineraryItems.find(item => item.id === a.id)
  );

  if (!prefs) {
    return null;
  }

  if (isValidated) {
    return (
      <div className="itinerary-result validation-success">
        <div className="success-card">
          <div className="success-icon">🎉</div>
          <h1 className="success-title">Itinéraire validé !</h1>
          <p className="success-message">
            Votre itinéraire "Aventure Alpine" a été enregistré avec succès.
            Préparez vos valises, la montagne vous attend !
          </p>
          <div className="success-actions">
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              Retour à l'accueil
            </button>
            <button className="btn btn-secondary btn-outline">
              Télécharger PDF
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="itinerary-result">
      {/* Header */}
      <header className="result-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate(-1)} aria-label="Retour">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <h1 className="result-title">Votre itinéraire</h1>
        </div>

        <button
          className="location-pill"
          onClick={() => setIsLocationModalOpen(true)}
        >
          📍 {currentLocation}
        </button>
      </header>

      {/* Content */}
      <div className="result-content">
        {/* Map Section */}
        <section className="itinerary-map-section">
          <div className="itinerary-map-container">
            <MapView activities={itineraryItems} center={mapCenter} />
          </div>
        </section>

        {/* Summary of choices */}
        <div className="itinerary-summary">
          <h2 className="summary-main-title">Votre sélection</h2>
          <div className="summary-stats">
            <div className="stat-item">
              <span className="stat-icon">⏱️</span>
              <span className="stat-value">{prefs.duration}</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">❤️</span>
              <span className="stat-value">{prefs.categories.length} cat.</span>
            </div>
            <div className="stat-item">
              <span className="stat-icon">💰</span>
              <span className="stat-value">{prefs.budget}€</span>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <section className="timeline-section">
          <div className="section-header">
            <h2 className="section-title">Chronologie du jour</h2>
            <button
              className="btn-add-activity"
              onClick={() => setIsAddModalOpen(true)}
            >
              + Ajouter
            </button>
          </div>

          <div className="timeline">
            {itineraryItems.length === 0 ? (
              <p className="empty-message">Aucune activité sélectionnée.</p>
            ) : (
              itineraryItems.map((act, index) => (
                <div key={act.id} className="timeline-item">
                  <div className="timeline-time">
                    <span className="start-time">{act.startTime}</span>
                  </div>
                  <div className="timeline-marker">
                    <div className="marker-circle">
                      {act.category === 'hiking' ? '🥾' :
                        act.category === 'gastronomy' ? '🍽️' :
                          act.category === 'adventure' ? '🧗' :
                            act.category === 'relaxation' ? '🧘' :
                              act.category === 'skiing' ? '⛷️' : '🏛️'}
                    </div>
                    <div className="marker-line"></div>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h3 className="timeline-title">{act.name}</h3>
                      <span className="timeline-category">{act.category}</span>
                    </div>
                    <p className="timeline-location">📍 {act.location}</p>

                    <div className="timeline-actions">
                      <div className="move-buttons">
                        <button
                          onClick={() => handleMoveItem(index, 'up')}
                          disabled={index === 0}
                          className="action-btn move-btn"
                          title="Monter"
                        >
                          ↑
                        </button>
                        <button
                          onClick={() => handleMoveItem(index, 'down')}
                          disabled={index === itineraryItems.length - 1}
                          className="action-btn move-btn"
                          title="Descendre"
                        >
                          ↓
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemoveItem(act.id)}
                        className="action-btn remove-btn"
                        title="Supprimer"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Footer actions */}
      <div className="result-footer">
        <button className="btn btn-secondary btn-outline" onClick={() => navigate('/')}>Recommencer</button>
        <button className="btn btn-primary" onClick={handleValidation}>Valider cet itinéraire</button>
      </div>

      {/* Modals */}
      <AddActivityModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddActivity={handleAddActivity}
        availableActivities={availableActivities}
      />

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        onSelectLocation={handleLocationChange}
        currentLocation={currentLocation}
      />
    </div>
  );
}
