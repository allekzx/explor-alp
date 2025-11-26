import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ActivityCategory, Difficulty } from '../types';
import './ItineraryBuilder.css';

const categories: { id: ActivityCategory; label: string; icon: string }[] = [
  { id: 'hiking', label: 'Randonnée', icon: '🥾' },
  { id: 'gastronomy', label: 'Gastronomie', icon: '🍽️' },
  { id: 'heritage', label: 'Patrimoine', icon: '🏛️' },
  { id: 'adventure', label: 'Aventure', icon: '🧗' },
  { id: 'relaxation', label: 'Détente', icon: '🧘' },
  { id: 'culture', label: 'Culture', icon: '🎭' },
];

const durations = [
  { id: 'half-day', label: 'Demi-journée', hours: 4, icon: '🌅' },
  { id: 'full-day', label: 'Journée complète', hours: 8, icon: '☀️' },
  { id: 'two-days', label: '2 jours', hours: 16, icon: '🌄' },
];

const difficulties: { id: Difficulty; label: string; icon: string }[] = [
  { id: 'easy', label: 'Facile', icon: '😊' },
  { id: 'moderate', label: 'Modéré', icon: '💪' },
  { id: 'hard', label: 'Difficile', icon: '🔥' },
];

export default function ItineraryBuilder() {
  const navigate = useNavigate();
  const [selectedDuration, setSelectedDuration] = useState('full-day');
  const [selectedCategories, setSelectedCategories] = useState<ActivityCategory[]>([]);
  const [selectedDifficulties, setSelectedDifficulties] = useState<Difficulty[]>(['easy', 'moderate']);
  const [budget, setBudget] = useState(50);

  const toggleCategory = (categoryId: ActivityCategory) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(c => c !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleDifficulty = (difficultyId: Difficulty) => {
    setSelectedDifficulties(prev =>
      prev.includes(difficultyId)
        ? prev.filter(d => d !== difficultyId)
        : [...prev, difficultyId]
    );
  };

  const handleGenerateItinerary = () => {
    // Sauvegarder les préférences dans localStorage ou state global
    const preferences = {
      duration: selectedDuration,
      categories: selectedCategories,
      difficulties: selectedDifficulties,
      budget
    };

    localStorage.setItem('itineraryPreferences', JSON.stringify(preferences));

    // Naviguer vers la page de l'itinéraire généré
    navigate('/itinerary');
  };

  const isFormValid = selectedCategories.length > 0 && selectedDifficulties.length > 0;

  return (
    <div className="itinerary-builder">
      {/* Header */}
      <header className="builder-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h1 className="builder-title">Créez votre journée idéale</h1>
      </header>

      <div className="builder-content">
        {/* Durée */}
        <section className="builder-section">
          <h2 className="section-title">
            <span className="title-icon">⏱️</span>
            Durée
          </h2>
          <div className="duration-grid">
            {durations.map(duration => (
              <button
                key={duration.id}
                className={`duration-card ${selectedDuration === duration.id ? 'active' : ''}`}
                onClick={() => setSelectedDuration(duration.id)}
              >
                <span className="duration-icon">{duration.icon}</span>
                <span className="duration-label">{duration.label}</span>
                <span className="duration-hours">{duration.hours}h</span>
              </button>
            ))}
          </div>
        </section>

        {/* Centres d'intérêt */}
        <section className="builder-section">
          <h2 className="section-title">
            <span className="title-icon">❤️</span>
            Centres d'intérêt
          </h2>
          <p className="section-description">
            Sélectionnez au moins une catégorie qui vous intéresse
          </p>
          <div className="interests-grid">
            {categories.map(category => (
              <button
                key={category.id}
                className={`interest-card ${selectedCategories.includes(category.id) ? 'active' : ''}`}
                onClick={() => toggleCategory(category.id)}
              >
                <span className="interest-icon">{category.icon}</span>
                <span className="interest-label">{category.label}</span>
                {selectedCategories.includes(category.id) && (
                  <span className="check-icon">✓</span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Niveau de difficulté */}
        <section className="builder-section">
          <h2 className="section-title">
            <span className="title-icon">💪</span>
            Niveau de difficulté
          </h2>
          <p className="section-description">
            Choisissez les niveaux qui vous conviennent
          </p>
          <div className="difficulty-grid">
            {difficulties.map(difficulty => (
              <button
                key={difficulty.id}
                className={`difficulty-card ${selectedDifficulties.includes(difficulty.id) ? 'active' : ''}`}
                onClick={() => toggleDifficulty(difficulty.id)}
              >
                <span className="difficulty-icon">{difficulty.icon}</span>
                <span className="difficulty-label">{difficulty.label}</span>
                {selectedDifficulties.includes(difficulty.id) && (
                  <span className="check-icon">✓</span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Budget */}
        <section className="builder-section">
          <h2 className="section-title">
            <span className="title-icon">💰</span>
            Budget maximum
          </h2>
          <div className="budget-container">
            <div className="budget-display">
              <span className="budget-value">{budget}€</span>
              <span className="budget-label">par personne</span>
            </div>
            <input
              type="range"
              min="0"
              max="200"
              step="10"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="budget-slider"
            />
            <div className="budget-range">
              <span>0€</span>
              <span>200€</span>
            </div>
          </div>
        </section>

        {/* Résumé */}
        <section className="builder-summary">
          <div className="summary-card">
            <h3 className="summary-title">Votre sélection</h3>
            <div className="summary-items">
              <div className="summary-item">
                <span className="summary-icon">⏱️</span>
                <span className="summary-text">
                  {durations.find(d => d.id === selectedDuration)?.label}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-icon">❤️</span>
                <span className="summary-text">
                  {selectedCategories.length} {selectedCategories.length > 1 ? 'catégories' : 'catégorie'}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-icon">💰</span>
                <span className="summary-text">Max {budget}€</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Bouton fixe en bas */}
      <div className="builder-footer">
        <button
          className="btn btn-primary btn-lg"
          onClick={handleGenerateItinerary}
          disabled={!isFormValid}
        >
          <span>Générer mon itinéraire</span>
          <span>✨</span>
        </button>
        {!isFormValid && (
          <p className="footer-hint">
            Sélectionnez au moins un centre d'intérêt et un niveau de difficulté
          </p>
        )}
      </div>
    </div>
  );
}
