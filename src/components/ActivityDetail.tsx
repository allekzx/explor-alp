import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, Marker, TileLayer } from 'react-leaflet';
import { useNavigate, useParams } from 'react-router-dom';
import { mockActivities } from '../data/mockData';
import './ActivityDetail.css';

// Avis mockés
const mockReviews = [
  {
    id: 1,
    author: 'Marie Dubois',
    rating: 5,
    date: '15 novembre 2025',
    comment: 'Magnifique randonnée ! Les paysages sont à couper le souffle. Je recommande vivement, surtout au printemps quand les fleurs sont en pleine floraison.'
  },
  {
    id: 2,
    author: 'Julien Petit',
    rating: 4,
    date: '8 novembre 2025',
    comment: 'Très belle balade, accessible et bien balisée. Parfait pour une sortie en famille. Prévoir de l\'eau et de bonnes chaussures.'
  }
];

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

const difficultyLabels: Record<string, string> = {
  easy: 'Facile',
  moderate: 'Modéré',
  hard: 'Difficile'
};

const difficultyColors: Record<string, string> = {
  easy: 'var(--color-success)',
  moderate: 'var(--color-warning)',
  hard: 'var(--color-danger)'
};

export default function ActivityDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const activity = mockActivities.find(a => a.id === id);

  if (!activity) {
    return (
      <div className="activity-detail-error">
        <h2>Activité non trouvée</h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Retour à l'accueil
        </button>
      </div>
    );
  }

  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}min`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h${mins}`;
  };

  return (
    <div className="activity-detail">
      {/* Header avec bouton retour */}
      <header className="detail-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Retour</span>
        </button>
        <h1 className="detail-title">Détails</h1>
        <button className="favorite-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </header>

      {/* Image principale */}
      <div className="detail-image-container">
        <div className="detail-image-placeholder">
          <span className="detail-category-icon" style={{ fontSize: '80px' }}>
            {activity.category === 'hiking' && '🥾'}
            {activity.category === 'gastronomy' && '🍽️'}
            {activity.category === 'heritage' && '🏛️'}
            {activity.category === 'adventure' && '🧗'}
            {activity.category === 'relaxation' && '🧘'}
            {activity.category === 'culture' && '🎭'}
          </span>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="detail-content">
        {/* Titre et note */}
        <div className="detail-main-info">
          <h2 className="activity-name">{activity.name}</h2>
          <div className="activity-rating-large">
            <span className="rating-stars">⭐⭐⭐⭐⭐</span>
            <span className="rating-number">{activity.rating.toFixed(1)}</span>
            <span className="rating-count">(12)</span>
          </div>
        </div>

        {/* Métadonnées */}
        <div className="detail-meta-grid">
          <div className="meta-card">
            <span className="meta-icon">⏱️</span>
            <div className="meta-info">
              <span className="meta-label">Durée</span>
              <span className="meta-value">{formatDuration(activity.duration)}</span>
            </div>
          </div>

          <div className="meta-card">
            <span className="meta-icon">📍</span>
            <div className="meta-info">
              <span className="meta-label">Lieu</span>
              <span className="meta-value">{activity.location}</span>
            </div>
          </div>

          <div className="meta-card">
            <span className="meta-icon">💪</span>
            <div className="meta-info">
              <span className="meta-label">Difficulté</span>
              <span
                className="meta-value"
                style={{ color: difficultyColors[activity.difficulty] }}
              >
                {difficultyLabels[activity.difficulty]}
              </span>
            </div>
          </div>

          <div className="meta-card">
            <span className="meta-icon">💰</span>
            <div className="meta-info">
              <span className="meta-label">Prix</span>
              <span className="meta-value">
                {activity.price === 0 ? 'Gratuit' : `${activity.price}€`}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <section className="detail-section">
          <h3 className="section-title">Description</h3>
          <p className="activity-description">{activity.description}</p>
        </section>

        {/* Carte de l'itinéraire */}
        {activity.coordinates && (
          <section className="detail-section">
            <h3 className="section-title">Carte de l'itinéraire</h3>
            <div className="detail-map-container">
              <MapContainer
                center={[activity.coordinates.lat, activity.coordinates.lng]}
                zoom={13}
                scrollWheelZoom={false}
                className="detail-map"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker
                  position={[activity.coordinates.lat, activity.coordinates.lng]}
                  icon={createCustomIcon(activity.category)}
                />
              </MapContainer>
            </div>
          </section>
        )}

        {/* Avis */}
        <section className="detail-section">
          <div className="reviews-header">
            <h3 className="section-title">Avis (12)</h3>
            <button className="btn-link">Voir tous les avis</button>
          </div>

          <div className="reviews-list">
            {mockReviews.map(review => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <div className="review-author">
                    <div className="author-avatar">
                      {review.author.charAt(0)}
                    </div>
                    <div className="author-info">
                      <span className="author-name">{review.author}</span>
                      <span className="review-date">{review.date}</span>
                    </div>
                  </div>
                  <div className="review-rating">
                    {'⭐'.repeat(review.rating)}
                  </div>
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bouton réserver fixe en bas */}
      <div className="detail-footer">
        <div className="footer-price">
          <span className="price-label">Prix par personne</span>
          <span className="price-value">
            {activity.price === 0 ? 'Gratuit' : `${activity.price}€`}
          </span>
        </div>
        <button className="btn btn-blue btn-lg">
          Réserver
        </button>
      </div>
    </div>
  );
}
