import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FishPage from './pages/FishPage';
import PlantsPage from './pages/PlantsPage';
import GearPage from './pages/GearPage';
import FormPage from './pages/FormPage';
import HelpPage from './pages/HelpPage';

function App() {
  const [activePage, setActivePage] = useState('start');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark-theme', darkMode);
  }, [darkMode]);

  const renderPage = () => {
    switch (activePage) {
      case 'ryby':
        return <FishPage />;
      case 'rosliny':
        return <PlantsPage />;
      case 'sprzet':
        return <GearPage />;
      case 'formularz':
        return <FormPage />;
      case 'pomoc':
        return <HelpPage />;
      case 'start':
      default:
        return <HomePage onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header
        activePage={activePage}
        onNavigate={setActivePage}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
      />

      {renderPage()}

      <Footer author="Mateusz Małek" indexNumber="103434" />
    </div>
  );
}

export default App;