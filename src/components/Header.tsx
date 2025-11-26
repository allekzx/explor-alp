import './Header.css';

interface HeaderProps {
  title?: string;
  location?: string;
  onLocationClick?: () => void;
}

export default function Header({
  title = "Explor'Alp",
  location = "Modane, Savoie",
  onLocationClick
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header-gradient-bg"></div>
      <div className="header-content">
        <div className="header-logo">
          <div className="logo-icon-wrapper">
            <svg
              className="logo-icon"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Mountain peaks */}
              <path
                d="M8 28L15 14L20 20L25 12L32 28H8Z"
                fill="url(#mountainGradient)"
                className="mountain-main"
              />
              <path
                d="M8 28L15 14L20 20L25 12L32 28"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.6"
              />
              {/* Sun/Moon */}
              <circle
                cx="30"
                cy="10"
                r="4"
                fill="url(#sunGradient)"
                className="sun-icon"
              />
              <defs>
                <linearGradient id="mountainGradient" x1="8" y1="12" x2="32" y2="28">
                  <stop offset="0%" stopColor="hsl(152, 48%, 45%)" />
                  <stop offset="50%" stopColor="hsl(152, 48%, 33%)" />
                  <stop offset="100%" stopColor="hsl(152, 48%, 25%)" />
                </linearGradient>
                <linearGradient id="sunGradient" x1="26" y1="6" x2="34" y2="14">
                  <stop offset="0%" stopColor="hsl(45, 100%, 65%)" />
                  <stop offset="100%" stopColor="hsl(35, 100%, 55%)" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="header-text">
            <h1 className="header-title">{title}</h1>
            <p className="header-subtitle">Votre guide alpin</p>
          </div>
        </div>

        <div
          className={`header-location ${onLocationClick ? 'clickable' : ''}`}
          onClick={onLocationClick}
          role={onLocationClick ? "button" : undefined}
          tabIndex={onLocationClick ? 0 : undefined}
        >
          <div className="location-icon-wrapper">
            <svg
              className="location-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                fill="url(#locationGradient)"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="9" r="2.5" fill="white" />
              <defs>
                <linearGradient id="locationGradient" x1="5" y1="2" x2="19" y2="22">
                  <stop offset="0%" stopColor="hsl(199, 89%, 58%)" />
                  <stop offset="100%" stopColor="hsl(199, 89%, 48%)" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="location-text">{location}</span>
        </div>
      </div>
    </header>
  );
}
