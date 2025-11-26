import type { Weather } from '../types';
import './WeatherCard.css';

interface WeatherCardProps {
  weather: Weather;
}

const weatherIcons: Record<string, string> = {
  sunny: '☀️',
  cloudy: '☁️',
  rainy: '🌧️',
  snowy: '❄️',
  stormy: '⛈️'
};

const weatherGradients: Record<string, string> = {
  sunny: 'linear-gradient(135deg, hsl(45, 100%, 60%) 0%, hsl(30, 100%, 55%) 100%)',
  cloudy: 'linear-gradient(135deg, hsl(210, 20%, 60%) 0%, hsl(210, 20%, 45%) 100%)',
  rainy: 'linear-gradient(135deg, hsl(210, 50%, 50%) 0%, hsl(210, 60%, 35%) 100%)',
  snowy: 'linear-gradient(135deg, hsl(200, 70%, 80%) 0%, hsl(200, 60%, 60%) 100%)',
  stormy: 'linear-gradient(135deg, hsl(240, 30%, 40%) 0%, hsl(240, 40%, 25%) 100%)'
};

export default function WeatherCard({ weather }: WeatherCardProps) {
  const gradient = weatherGradients[weather.condition] || weatherGradients.sunny;

  return (
    <div className="weather-card glass-card">
      <div className="weather-header">
        <div className="weather-icon-container" style={{ background: gradient }}>
          <span className="weather-icon-emoji">{weatherIcons[weather.condition]}</span>
        </div>
        <div className="weather-info">
          <h3 className="weather-title">Météo du jour</h3>
          <p className="weather-description">{weather.description}</p>
        </div>
      </div>

      <div className="weather-stats">
        <div className="weather-stat">
          <div className="stat-icon">🌡️</div>
          <div className="stat-content">
            <span className="stat-value">{weather.temperature}°C</span>
            <span className="stat-label">Température</span>
          </div>
        </div>

        <div className="weather-stat">
          <div className="stat-icon">💧</div>
          <div className="stat-content">
            <span className="stat-value">{weather.humidity}%</span>
            <span className="stat-label">Humidité</span>
          </div>
        </div>

        <div className="weather-stat">
          <div className="stat-icon">💨</div>
          <div className="stat-content">
            <span className="stat-value">{weather.windSpeed} km/h</span>
            <span className="stat-label">Vent</span>
          </div>
        </div>
      </div>
    </div>
  );
}
