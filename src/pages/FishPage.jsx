import { useState } from 'react';

const FISH_LIST = [
  { name: 'Gupik', minLiters: 54, notes: 'Kolorowy, szybko się mnoży.' },
  { name: 'Kirysek panda', minLiters: 60, notes: 'Lubi dno z drobnym piaskiem.' },
  { name: 'Neon Innesa', minLiters: 60, notes: 'Najlepiej w stadzie od 8 sztuk.' },
  { name: 'Bojownik', minLiters: 25, notes: 'Raczej pojedynczo z łagodną obsadą.' },
  { name: 'Danio pręgowany', minLiters: 54, notes: 'Bardzo ruchliwy, lubi chłodniejszą wodę.' },
  { name: 'Zbrojnik niebieski', minLiters: 100, notes: 'Potrzebuje korzenia w akwarium.' },
];

function FishPage() {
  const [maxTankLiters, setMaxTankLiters] = useState(120);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFish = FISH_LIST.filter(
    (fish) =>
      fish.minLiters <= maxTankLiters &&
      fish.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="container py-4">
      <div className="row g-4 align-items-center">
        <div className="col-md-7">
          <h1 className="section-title">Ryby do pierwszego akwarium</h1>
          <p>
            Na start najlepiej wybierać gatunki spokojne i łatwe w karmieniu.
            Należy pamiętać o tym, aby nie przerybić zbiornika, ponieważ wpłynie to
            negatywnie na nasze ryby.
          </p>
        </div>

        <div className="col-md-5">
          <img
            className="card img-fluid"
            src={`${import.meta.env.BASE_URL}zdjecia/zdjecie2.jpg`}
            alt="Kolorowe ryby"
          />
        </div>
      </div>

      <section className="my-4">
        <h2>Dobór akwarium do gatunku ryb</h2>

        <div className="card p-3 mb-3">
          <div className="row g-3 align-items-end">
            <div className="col-md-6">
              <label className="form-label" htmlFor="fishSearch">
                Szukaj gatunku:
              </label>
              <input
                id="fishSearch"
                type="text"
                className="form-control"
                placeholder="np. Neon, Bojownik..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="tankFilter">
                Pojemność Twojego akwarium: <strong>{maxTankLiters} l</strong>
              </label>
              <input
                id="tankFilter"
                type="range"
                className="form-range"
                min="20"
                max="120"
                step="5"
                value={maxTankLiters}
                onChange={(e) => setMaxTankLiters(Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Gatunek</th>
                <th>Minimum</th>
                <th>Uwagi</th>
              </tr>
            </thead>
            <tbody>
              {filteredFish.length > 0 ? (
                filteredFish.map((fish) => (
                  <tr key={fish.name}>
                    <td>{fish.name}</td>
                    <td>{fish.minLiters} l</td>
                    <td>{fish.notes}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center">
                    Brak gatunków spełniających wybrane kryteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="row g-3">
        <h2>Dobre porady na start</h2>
        <div className="col-md-4">
          <div className="alert alert-primary">Nie wpuszczaj ryb do świeżo zalanego akwarium.</div>
        </div>
        <div className="col-md-4">
          <div className="alert alert-success">Najpierw sprawdź filtr i temperaturę.</div>
        </div>
        <div className="col-md-4">
          <div className="alert alert-warning">Karmienie małe, ale regularne.</div>
        </div>
      </section>
    </main>
  );
}

export default FishPage;