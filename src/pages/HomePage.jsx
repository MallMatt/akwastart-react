import HeroCarousel from '../components/HeroCarousel';
import OfferCard from '../components/OfferCard';

function HomePage({ onNavigate }) {
  const today = new Date().toLocaleDateString('pl-PL');
  const baseUrl = import.meta.env.BASE_URL;

  const slides = [
    { src: `${baseUrl}zdjecia/zdjecie1.jpg`, alt: 'Akwarium z rybami' },
    { src: `${baseUrl}zdjecia/zdjecie2.jpg`, alt: 'Ryby akwariowe' },
    { src: `${baseUrl}zdjecia/zdjecie3.jpg`, alt: 'Rośliny akwariowe' },
  ];

  const offers = [
    {
      badgeText: 'start',
      badgeClass: 'bg-primary text-white',
      cardClass: 'offer-blue',
      title: 'Zestaw 54 l',
      description: 'Akwarium, filtr, grzałka, pokrywa i podstawowe akcesoria do pierwszego zbiornika.',
      price: 'od 249 zł',
    },
    {
      badgeText: 'rośliny',
      badgeClass: 'bg-success text-white',
      cardClass: 'offer-green',
      title: 'Pakiet roślin łatwych',
      description: 'Anubias, nurzaniec i kryptokoryna, czyli rośliny, które nie wymagają mocnego światła.',
      price: 'od 39 zł',
    },
    {
      badgeText: 'serwis',
      badgeClass: 'bg-warning text-dark',
      cardClass: 'offer-yellow',
      title: 'Pakiet pielęgnacyjny',
      description: 'Odmulacz, siatka, czyścik do szyb i uzdatniacz do wody przydatny przy podmianach.',
      price: 'od 59 zł',
    },
  ];

  return (
    <>
      <section className="hero py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <div className="hero-card p-4">
                <p>
                  Witamy w naszym sklepie akwarystycznym online! Oferujemy wysokiej jakości akcesoria,
                  pokarmy, rośliny i wyposażenie dla akwariów słodkowodnych oraz morskich. Dzięki
                  starannie wyselekcjonowanemu asortymentowi i fachowemu wsparciu pomożemy Ci stworzyć
                  zdrowe i piękne środowisko dla Twoich podopiecznych. Zakupy wygodnie, szybko i z pasją do akwarystyki!
                </p>
                <p className="mb-0">
                  <strong>Dzisiaj:</strong> <span>{today}</span>
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <HeroCarousel slides={slides} />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-4">
        <h2 className="section-title">Co u nas znajdziesz?</h2>
        <div className="row g-3 mt-2">
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="card-title">
                  <img className="icon-sm" src={`${baseUrl}ikony/clown-fish.png`} alt="" />
                  Ryby
                </h3>
                <p>
                  W naszej ofercie znajdziesz szeroki wybór ryb akwariowych pochodzących od sprawdzonych hodowców.
                  Oferujemy gatunki odpowiednie zarówno dla początkujących miłośników akwarystyki, jak i doświadczonych pasjonatów.
                </p>
                <button className="btn btn-outline-primary" onClick={() => onNavigate('ryby')}>
                  Zobacz
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="card-title">
                  <img className="icon-sm" src={`${baseUrl}ikony/grow-plant.png`} alt="" />
                  Rośliny
                </h3>
                <p>
                  Rośliny akwariowe nie tylko podkreślają naturalne piękno zbiornika, ale również wpływają na jego równowagę biologiczną.
                  Oferujemy rośliny dla początkujących, łatwe w uprawie i odporne na zmienne warunki.
                </p>
                <button className="btn btn-outline-success" onClick={() => onNavigate('rosliny')}>
                  Zobacz
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="card-title">
                  <img className="icon-sm" src={`${baseUrl}ikony/fish-tank.png`} alt="" />
                  Sprzęt
                </h3>
                <p>
                  Prawidłowo dobrany sprzęt to podstawa funkcjonowania każdego akwarium. W naszym asortymencie znajdują się
                  filtry, oświetlenie, grzałki, pompy, napowietrzacze oraz testy wody.
                </p>
                <button className="btn btn-warning" onClick={() => onNavigate('sprzet')}>
                  Zobacz
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-4">
        <h2 className="section-title">Polecane zestawy na start</h2>
        <p className="text-muted">Kilka prostych propozycji dla osób, które dopiero składają swoje pierwsze akwarium.</p>
        <div className="row g-3 mt-2">
          {offers.map((offer) => (
            <OfferCard key={offer.title} {...offer} />
          ))}
        </div>
      </section>

      <section className="container py-4">
        <div className="row g-4">
          <div className="col-md-7">
            <h2 className="section-title">Szybki start akwarium</h2>
            <table className="table table-striped mt-3">
              <thead>
                <tr>
                  <th>Krok</th>
                  <th>Co zrobić?</th>
                  <th>Kiedy?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>Ustaw akwarium i wsyp podłoże.</td>
                  <td>Dzień 1</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Posadź rośliny oraz uruchom filtr.</td>
                  <td>Dzień 1</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Odczekaj, aż zbiornik dojrzeje.</td>
                  <td>2-3 tygodnie</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Wpuszczaj ryby stopniowo.</td>
                  <td>Po testach wody</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="col-md-5">
            <div className="student-note p-3">
              <h2>Masz pytanie?</h2>
              <p>
                Wypełnij formularz planowania akwarium, a nasz pracownik odezwie się do Ciebie w ciągu najbliższych 24h roboczych.
              </p>
              <button className="btn btn-success" onClick={() => onNavigate('formularz')}>
                Przejdź do formularza
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;