import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import type { Activity } from '../types';
import './MapView.css';

interface MapViewProps {
  activities: Activity[];
  center?: [number, number];
  zoom?: number;
}

// Icônes personnalisées pour les marqueurs
const categoryColors: Record<string, string> = {
  hiking: '#2D7A4F',
  gastronomy: '#F59E0B',
  heritage: '#8B5CF6',
  adventure: '#EF4444',
  relaxation: '#0EA5E9',
  culture: '#EC4899',
  skiing: '#3B82F6'
};

const createCustomIcon = (category: string) => {
  const color = categoryColors[category] || '#2D7A4F';

  return new Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(`
      <svg width="32" height="40" viewBox="0 0 32 40" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C7.163 0 0 7.163 0 16c0 8.837 16 24 16 24s16-15.163 16-24C32 7.163 24.837 0 16 0z" 
              fill="${color}" 
              stroke="white" 
              stroke-width="2"/>
        <circle cx="16" cy="16" r="6" fill="white"/>
      </svg>
    `)}`,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -40]
  });
};

export default function MapView({
  activities,
  center = [45.2, 6.7], // Modane, Savoie
  zoom = 11
}: MapViewProps) {
  return (
    <div className="map-container">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className="map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {activities.map(activity => {
          if (!activity.coordinates) return null;

          return (
            <Marker
              key={activity.id}
              position={[activity.coordinates.lat, activity.coordinates.lng]}
              icon={createCustomIcon(activity.category)}
            >
              <Popup>
                <div className="map-popup">
                  <h4 className="popup-title">{activity.name}</h4>
                  <p className="popup-location">📍 {activity.location}</p>
                  <div className="popup-meta">
                    <span className="popup-rating">⭐ {activity.rating}</span>
                    <span className="popup-price">
                      {activity.price === 0 ? 'Gratuit' : `${activity.price}€`}
                    </span>
                  </div>
                  <button className="popup-btn btn-sm btn-primary">
                    Voir plus
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
