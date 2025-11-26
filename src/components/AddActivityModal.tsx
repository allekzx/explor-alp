import type { Activity } from '../types';
import './LocationModal.css'; // Reuse modal styles

interface AddActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddActivity: (activity: Activity) => void;
  availableActivities: Activity[];
}

export default function AddActivityModal({ isOpen, onClose, onAddActivity, availableActivities }: AddActivityModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content add-activity-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Ajouter une activité</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          <div className="activities-list">
            {availableActivities.length === 0 ? (
              <p className="empty-message">Aucune autre activité disponible pour le moment.</p>
            ) : (
              availableActivities.map(activity => (
                <div key={activity.id} className="activity-item-card">
                  <div className="activity-item-image">
                    {/* Placeholder for image */}
                    <span className="category-emoji">
                      {activity.category === 'hiking' ? '🥾' :
                        activity.category === 'gastronomy' ? '🍽️' :
                          activity.category === 'adventure' ? '🧗' :
                            activity.category === 'relaxation' ? '🧘' :
                              activity.category === 'skiing' ? '⛷️' : '🏛️'}
                    </span>
                  </div>
                  <div className="activity-item-content">
                    <h3 className="activity-item-title">{activity.name}</h3>
                    <div className="activity-item-meta">
                      <span>⏱️ {activity.duration} min</span>
                      <span>⭐ {activity.rating}</span>
                      <span>💰 {activity.price === 0 ? 'Gratuit' : `${activity.price}€`}</span>
                    </div>
                  </div>
                  <button
                    className="add-btn"
                    onClick={() => {
                      onAddActivity(activity);
                      onClose();
                    }}
                  >
                    Ajouter
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
