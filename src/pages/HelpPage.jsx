import { useState } from 'react';

const ADVICE_DATA = {
  woda: {
    title: 'Problem z wodą',
    text: 'Mętna woda wynika z niedojrzałego akwarium, braku filtracji lub przekarmienia ryb.',
  },
  ryby: {
    title: 'Ryby',
    text: 'Dziwne zachowanie ryb może oznaczać stres, złe parametry wody lub choroby.',
  },
  glony: {
    title: 'Glony',
    text: 'Glony pojawiają się przy nadmiarze światła i składników odżywczych.',
  },
};

function HelpPage() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [noteName, setNoteName] = useState('');
  const [noteLiters, setNoteLiters] = useState(60);
  const [noteCategory, setNoteCategory] = useState('serwis');
  const [notes, setNotes] = useState(() =>
    JSON.parse(localStorage.getItem('fishPlans') || '[]')
  );
  const [lastPlan, setLastPlan] = useState(
    () => sessionStorage.getItem('lastPlan') || 'Brak danych w sesji'
  );

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteName.trim()) return;

    const newItem = {
      id: Date.now(),
      name: noteName.trim(),
      liters: noteLiters,
      food: noteCategory,
    };

    const updated = [...notes, newItem];
    setNotes(updated);
    localStorage.setItem('fishPlans', JSON.stringify(updated));

    const sessionMsg = `Ostatni plan: ${newItem.name}`;
    sessionStorage.setItem('lastPlan', sessionMsg);
    setLastPlan(sessionMsg);
    setNoteName('');
  };

  const handleClearNotes = () => {
    setNotes([]);
    localStorage.removeItem('fishPlans');
    sessionStorage.removeItem('lastPlan');
    setLastPlan('Brak danych w sesji');
  };

  return (
    <main className="container py-4">
      <h1 className="section-title">Pomoc akwaryście</h1>
      <p className="text-muted">Najczęstsze problemy w akwarium i lokalny notatnik</p>

      <div className="row g-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2>Szybka pomoc</h2>

              <div className="mb-3" role="group" aria-label="Wybór problemu">
                <button
                  className="btn btn-primary me-2"
                  type="button"
                  onClick={() => setSelectedTopic('woda')}
                >
                  Problem z wodą
                </button>
                <button
                  className="btn btn-success me-2"
                  type="button"
                  onClick={() => setSelectedTopic('ryby')}
                >
                  Ryby
                </button>
                <button
                  className="btn btn-warning"
                  type="button"
                  onClick={() => setSelectedTopic('glony')}
                >
                  Glony
                </button>
              </div>

              <div className="spa-panel">
                {selectedTopic ? (
                  <>
                    <h3>{ADVICE_DATA[selectedTopic].title}</h3>
                    <p>{ADVICE_DATA[selectedTopic].text}</p>
                  </>
                ) : (
                  <>
                    <h3>Wybierz problem</h3>
                    <p>Kliknij przycisk aby zobaczyć poradę.</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2>Notatnik akwarysty</h2>

              <form onSubmit={handleAddNote}>
                <label className="form-label" htmlFor="fishName">Co zapisać?</label>
                <input
                  className="form-control mb-2"
                  id="fishName"
                  required
                  placeholder="np. podmiana wody"
                  value={noteName}
                  onChange={(e) => setNoteName(e.target.value)}
                />

                <label className="form-label" htmlFor="fishLiters">Litraż akwarium</label>
                <input
                  className="form-control mb-2"
                  id="fishLiters"
                  type="number"
                  min="10"
                  required
                  value={noteLiters}
                  onChange={(e) => setNoteLiters(e.target.value)}
                />

                <label className="form-label" htmlFor="fishFood">Kategoria</label>
                <select
                  className="form-select mb-3"
                  id="fishFood"
                  value={noteCategory}
                  onChange={(e) => setNoteCategory(e.target.value)}
                >
                  <option>serwis</option>
                  <option>karmienie</option>
                  <option>test wody</option>
                  <option>zakupy</option>
                </select>

                <button className="btn btn-success me-2" type="submit">Zapisz notatkę</button>
                <button className="btn btn-outline-primary" type="button" onClick={handleClearNotes}>
                  Usuń notatki
                </button>
              </form>

              <h3 className="mt-3">Moje notatki</h3>
              <ul className="storage-list">
                {notes.length === 0 ? (
                  <li>Brak danych</li>
                ) : (
                  notes.map((item, idx) => (
                    <li key={item.id || idx}>
                      {item.name} - {item.liters}l - {item.food}
                    </li>
                  ))
                )}
              </ul>

              <p className="form-text">{lastPlan}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default HelpPage;