import type { Activity } from '../types';
import './ActivityCard.css';

interface ActivityCardProps {
  activity: Activity;
  onClick?: () => void;
}

const categoryIcons: Record<string, string> = {
  hiking: '🥾',
  skiing: '⛷️',
  gastronomy: '🍽️',
  heritage: '🏛️',
  adventure: '🧗',
  relaxation: '🧘',
  culture: '🎭'
};

const difficultyColors: Record<string, string> = {
  easy: 'var(--color-success)',
  moderate: 'var(--color-warning)',
  hard: 'var(--color-danger)'
};

const difficultyLabels: Record<string, string> = {
  easy: 'Facile',
  moderate: 'Modéré',
  hard: 'Difficile'
};

export default function ActivityCard({ activity, onClick }: ActivityCardProps) {
  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}min`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h${mins}`;
  };

  return (
    <div className="activity-card glass-card" onClick={onClick}>
      <div className="activity-image-container">
        <div className="activity-image-placeholder">
          <span className="activity-category-icon">
            {categoryIcons[activity.category]}
          </span>
        </div>
        <div className="activity-badges">
          <span
            className="badge difficulty-badge"
            style={{ backgroundColor: `${difficultyColors[activity.difficulty]}33`, color: difficultyColors[activity.difficulty] }}
          >
            {difficultyLabels[activity.difficulty]}
          </span>
          {activity.price === 0 && (
            <span className="badge badge-success">Gratuit</span>
          )}
        </div>
      </div>

      <div className="activity-content">
        <div className="activity-header">
          <h3 className="activity-title">{activity.name}</h3>
          <div className="activity-rating">
            <span className="rating-star">⭐</span>
            <span className="rating-value">{activity.rating.toFixed(1)}</span>
          </div>
        </div>

        <p className="activity-description">{activity.description}</p>

        <div className="activity-meta">
          <div className="meta-item">
            <span className="meta-icon">📍</span>
            <span className="meta-text">{activity.location}</span>
          </div>
          <div className="meta-item">
            <span className="meta-icon">⏱️</span>
            <span className="meta-text">{formatDuration(activity.duration)}</span>
          </div>
          {activity.price > 0 && (
            <div className="meta-item">
              <span className="meta-icon">💰</span>
              <span className="meta-text">{activity.price}€</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
