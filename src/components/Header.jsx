import Navigation from './Navigation';

function Header({ activePage, onNavigate, darkMode, onToggleTheme }) {
  return (
    <header className="site-top">
      <Navigation
        activePage={activePage}
        onNavigate={onNavigate}
        darkMode={darkMode}
        onToggleTheme={onToggleTheme}
      />
    </header>
  );
}

export default Header;