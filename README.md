# AkwaStart – Aplikacja webowa w React

Projekt zaliczeniowy polegający na migracji statycznej strony internetowej **AkwaStart** (HTML5, CSS3, Bootstrap, JavaScript) do nowoczesnej aplikacji SPA opartej na **React + Vite**, wraz z konfiguracją automatycznego budowania i wdrażania (**CI/CD**) na **GitHub Pages** za pomocą **GitHub Actions**.

**Autor:** Mateusz Małek (nr indeksu: 103434)

## Wykorzystane technologie
- **React 19** i **JSX** (komponenty funkcyjne, `props`, hooki `useState`, `useEffect`)
- **JavaScript (ES6+)**
- **HTML5** i **CSS3** (RWD, zmienne CSS, Flexbox, media queries)
- **Bootstrap 5**
- **Node.js** i **npm**
- **Vite**
- **Git** i **GitHub**
- **GitHub Actions** oraz **GitHub Pages**

## Funkcjonalności aplikacji
- **Podział na komponenty:** `Header`, `Navigation`, `HeroCarousel`, `OfferCard`, `Footer` oraz 6 podstron (`HomePage`, `FishPage`, `PlantsPage`, `GearPage`, `FormPage`, `HelpPage`).
- **Interaktywny filtr gatunków ryb (`useState`):** wyszukiwanie po nazwie oraz filtrowanie ryb według pojemności posiadanego akwarium.
- **Przełącznik motywu jasnego i ciemnego (`useState` + `useEffect`):** zmiana trybu wyświetlania w nawigacji.
- **Kalkulator litrażu akwarium:** obliczanie pojemności zbiornika na podstawie podanych wymiarów w centymetrach.
- **Formularz planowania akwarium:** lokalna walidacja pól (imię, e-mail, litraż, wybór wyposażenia i typu zbiornika).
- **Szybka pomoc oraz Notatnik akwarysty:** dynamiczne przełączanie porad oraz trwały zapis notatek w `localStorage` i `sessionStorage`.

## Instrukcja uruchomienia projektu lokalnie

1. Sklonuj repozytorium:
   ```bash
   git clone [https://github.com/MallMatt/akwastart-react.git](https://github.com/MallMatt/akwastart-react.git)
   cd akwastart-react