import { useState } from 'react';

function GearPage() {
  const [length, setLength] = useState(60);
  const [width, setWidth] = useState(30);
  const [height, setHeight] = useState(35);
  const [resultText, setResultText] = useState('Wynik pojawi się tutaj.');

  const handleCalculate = () => {
    const liters = Math.round((Number(length) * Number(width) * Number(height)) / 1000);
    if (liters > 0) {
      setResultText(`Pojemność akwarium: ${liters} l`);
    } else {
      setResultText('Wpisz poprawne dane.');
    }
  };

  return (
    <main className="container py-4">
      <div className="row g-4">
        <div className="col-md-6">
          <h1 className="section-title">Sprzęt</h1>
          <p>
            Podstawowy zestaw to filtr, grzałka, oświetlenie,
            podłoże i testy wody.
          </p>
          <img
            className="card img-fluid"
            src={`${import.meta.env.BASE_URL}zdjecia/zdjecie6.jpg`}
            alt="Sprzęt akwariowy"
          />
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2>Kalkulator litrażu</h2>
              <p>Wpisz wymiary akwarium w centymetrach.</p>

              <label className="form-label" htmlFor="tankLength">Długość</label>
              <input
                className="form-control mb-2"
                id="tankLength"
                type="number"
                min="1"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />

              <label className="form-label" htmlFor="tankWidth">Szerokość</label>
              <input
                className="form-control mb-2"
                id="tankWidth"
                type="number"
                min="1"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
              />

              <label className="form-label" htmlFor="tankHeight">Wysokość</label>
              <input
                className="form-control mb-3"
                id="tankHeight"
                type="number"
                min="1"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />

              <button className="btn btn-primary" type="button" onClick={handleCalculate}>
                Oblicz
              </button>

              <div className="result-box mt-3">{resultText}</div>
            </div>
          </div>
        </div>
      </div>

      <section className="simple-flex mt-4">
        <div className="alert alert-primary">
          <strong>Filtr</strong><br />
          Powinien chodzić cały czas.
        </div>
        <div className="alert alert-success">
          <strong>Grzałka</strong><br />
          Przydatna dla ryb tropikalnych.
        </div>
        <div className="alert alert-warning">
          <strong>Światło</strong><br />
          Nie świeć za długo na początku.
        </div>
      </section>
    </main>
  );
}

export default GearPage;