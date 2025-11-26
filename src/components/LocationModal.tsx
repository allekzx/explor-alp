import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import './LocationModal.css';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLocation: (location: string, coordinates: { lat: number; lng: number }) => void;
  currentLocation: string;
}

interface LocationData {
  id: string;
  name: string;
  region: string;
  coordinates: { lat: number; lng: number };
  description: string;
  emoji: string;
}

const locations: LocationData[] = [
  {
    id: 'modane',
    name: 'Modane',
    region: 'Maurienne',
    coordinates: { lat: 45.1833, lng: 6.6500 },
    description: 'Porte d\'entrée de la Haute Maurienne',
    emoji: '🏔️'
  },
  {
    id: 'val-cenis',
    name: 'Val Cenis',
    region: 'Haute Maurienne',
    coordinates: { lat: 45.2833, lng: 6.9167 },
    description: 'Station de ski et village authentique',
    emoji: '⛷️'
  },
  {
    id: 'valloire',
    name: 'Valloire',
    region: 'Maurienne',
    coordinates: { lat: 45.1667, lng: 6.4333 },
    description: 'Village de charme au pied du Galibier',
    emoji: '🎿'
  },
  {
    id: 'saint-jean',
    name: 'Saint-Jean-de-Maurienne',
    region: 'Maurienne',
    coordinates: { lat: 45.2761, lng: 6.3444 },
    description: 'Capitale historique de la Maurienne',
    emoji: '🏛️'
  },
  {
    id: 'bonneval',
    name: 'Bonneval-sur-Arc',
    region: 'Haute Maurienne',
    coordinates: { lat: 45.3667, lng: 7.0333 },
    description: 'Plus beau village de France',
    emoji: '⭐'
  },
  {
    id: 'aussois',
    name: 'Aussois',
    region: 'Haute Maurienne',
    coordinates: { lat: 45.2300, lng: 6.7400 },
    description: 'Village ensoleillé face à la Vanoise',
    emoji: '☀️'
  }
];

// Custom marker icon
const createLocationIcon = (isActive: boolean) => new Icon({
  iconUrl: `data:image/svg+xml;base64,${btoa(`
    <svg width="36" height="48" viewBox="0 0 36 48" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad${isActive ? '-active' : ''}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:${isActive ? 'hsl(152, 48%, 45%)' : 'hsl(199, 89%, 48%)'};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${isActive ? 'hsl(152, 48%, 33%)' : 'hsl(199, 89%, 38%)'};stop-opacity:1" />
        </linearGradient>
      </defs>
      <path d="M18 0C8.059 0 0 8.059 0 18c0 10.941 18 30 18 30s18-19.059 18-30C36 8.059 27.941 0 18 0z" 
            fill="url(#grad${isActive ? '-active' : ''})" 
            stroke="white" 
            stroke-width="2"/>
      <circle cx="18" cy="18" r="7" fill="white"/>
    </svg>
  `)}`,
  iconSize: [36, 48],
  iconAnchor: [18, 48],
  popupAnchor: [0, -48]
});

// Component to handle map center changes
function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  map.setView(center, 10, { animate: true });
  return null;
}

export default function LocationModal({ isOpen, onClose, onSelectLocation, currentLocation }: LocationModalProps) {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const currentLocationData = locations.find(loc => loc.name === currentLocation);
  const mapCenter: [number, number] = currentLocationData
    ? [currentLocationData.coordinates.lat, currentLocationData.coordinates.lng]
    : [45.2, 6.7];

  if (!isOpen) return null;

  const handleSelectLocation = (loc: LocationData) => {
    onSelectLocation(loc.name, loc.coordinates);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content location-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Changer de localisation</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-tabs">
          <button
            className={`tab-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <span className="tab-icon">📋</span>
            Liste
          </button>
          <button
            className={`tab-btn ${viewMode === 'map' ? 'active' : ''}`}
            onClick={() => setViewMode('map')}
          >
            <span className="tab-icon">🗺️</span>
            Carte
          </button>
        </div>

        <div className="modal-body">
          {viewMode === 'list' ? (
            <>
              <p className="modal-description">
                Sélectionnez votre camp de base pour découvrir les activités à proximité.
              </p>

              <div className="locations-grid">
                {locations.map(loc => (
                  <button
                    key={loc.id}
                    className={`location-card ${currentLocation === loc.name ? 'active' : ''}`}
                    onClick={() => handleSelectLocation(loc)}
                  >
                    <div className="location-icon">{loc.emoji}</div>
                    <div className="location-info">
                      <span className="location-name">{loc.name}</span>
                      <span className="location-region">{loc.region}</span>
                      <span className="location-description">{loc.description}</span>
                    </div>
                    {currentLocation === loc.name && <span className="check-icon">✓</span>}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="map-view-container">
              <p className="modal-description">
                Cliquez sur un marqueur pour sélectionner votre localisation.
              </p>

              <div className="location-map">
                <MapContainer
                  center={mapCenter}
                  zoom={10}
                  scrollWheelZoom={true}
                  className="leaflet-map"
                >
                  <MapController center={mapCenter} />
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />

                  {locations.map(loc => (
                    <Marker
                      key={loc.id}
                      position={[loc.coordinates.lat, loc.coordinates.lng]}
                      icon={createLocationIcon(currentLocation === loc.name)}
                      eventHandlers={{
                        click: () => handleSelectLocation(loc)
                      }}
                    >
                      <Popup>
                        <div className="location-popup">
                          <div className="popup-emoji">{loc.emoji}</div>
                          <h4 className="popup-title">{loc.name}</h4>
                          <p className="popup-region">{loc.region}</p>
                          <p className="popup-description">{loc.description}</p>
                          <button
                            className="popup-select-btn btn-sm btn-primary"
                            onClick={() => handleSelectLocation(loc)}
                          >
                            Sélectionner
                          </button>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
