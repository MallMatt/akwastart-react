import { useState } from 'react';

function Navigation({ activePage, onNavigate, darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { id: 'start', label: 'Start' },
    { id: 'ryby', label: 'Ryby' },
    { id: 'rosliny', label: 'Rośliny' },
    { id: 'sprzet', label: 'Sprzęt' },
    { id: 'formularz', label: 'Formularz' },
    { id: 'pomoc', label: 'Pomoc akwaryście' },
  ];

  const handleSelect = (pageId) => {
    onNavigate(pageId);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <button
          type="button"
          className="navbar-brand btn btn-link text-decoration-none text-dark fw-bold d-flex align-items-center p-0"
          onClick={() => handleSelect('start')}
        >
          <img className="icon-sm" src={`${import.meta.env.BASE_URL}ikony/clown-fish.png`} alt="Logo AkwaStart" />
          AkwaStart
        </button>

        <button
          className="navbar-toggler"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Przełącz nawigację"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="mainNav">
          <ul className="navbar-nav me-auto">
            {navItems.map((item) => (
              <li key={item.id} className="nav-item">
                <button
                  type="button"
                  className={`nav-link btn btn-link ${activePage === item.id ? 'active fw-bold' : ''}`}
                  onClick={() => handleSelect(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="btn btn-sm btn-light mt-2 mt-lg-0"
            onClick={onToggleTheme}
          >
            {darkMode ? '☀️ Tryb jasny' : '🌙 Tryb ciemny'}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;