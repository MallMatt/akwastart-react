import { useState } from 'react';

const INITIAL_FORM = {
  name: '',
  email: '',
  liters: '',
  level: 'Początkujący',
  type: 'towarzyskie',
  gear: [],
  notes: '',
};

function FormPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState(null);

  const handleGearChange = (item) => {
    setFormData((prev) => ({
      ...prev,
      gear: prev.gear.includes(item)
        ? prev.gear.filter((g) => g !== item)
        : [...prev.gear, item],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      formData.name.trim().length < 3 ||
      !formData.email.includes('@') ||
      Number(formData.liters) < 10
    ) {
      setStatus({ type: 'warning', text: 'Błędne dane formularza.' });
      return;
    }

    setStatus({
      type: 'success',
      text: `OK – dane poprawne. Dziękujemy ${formData.name}! Zgłoszenie dla akwarium ${formData.liters} l (${formData.type}) zostało zapisane lokalnie.`,
    });
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setStatus(null);
  };

  return (
    <main className="container py-4">
      <h1 className="section-title">Formularz planowania akwarium</h1>
      <p>Formularz sprawdza pola lokalnie, bez wysyłania danych do internetu.</p>

      <form className="card p-4" onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" htmlFor="name">Imię</label>
            <input
              className="form-control"
              id="name"
              type="text"
              placeholder="np. Mateusz"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="email">Email</label>
            <input
              className="form-control"
              id="email"
              type="email"
              placeholder="adres@email.pl"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="liters">Litraż akwarium</label>
            <input
              className="form-control"
              id="liters"
              type="number"
              min="10"
              max="600"
              value={formData.liters}
              onChange={(e) => setFormData({ ...formData, liters: e.target.value })}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="level">Poziom</label>
            <select
              className="form-select"
              id="level"
              value={formData.level}
              onChange={(e) => setFormData({ ...formData, level: e.target.value })}
            >
              <option>Początkujący</option>
              <option>Średni</option>
              <option>Zaawansowany</option>
            </select>
          </div>
        </div>

        <fieldset className="mt-3">
          <legend>Typ akwarium</legend>
          {['towarzyskie', 'roślinne', 'krewetkarium'].map((tankType) => (
            <label key={tankType} className="form-check">
              <input
                type="radio"
                name="type"
                value={tankType}
                checked={formData.type === tankType}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              />{' '}
              {tankType.charAt(0).toUpperCase() + tankType.slice(1)}
            </label>
          ))}
        </fieldset>

        <fieldset className="mt-3">
          <legend>Co już masz?</legend>
          {[
            { id: 'filtr', label: 'Filtr' },
            { id: 'grzalka', label: 'Grzałka' },
            { id: 'testy', label: 'Testy wody' },
          ].map((item) => (
            <label key={item.id} className="form-check">
              <input
                type="checkbox"
                checked={formData.gear.includes(item.id)}
                onChange={() => handleGearChange(item.id)}
              />{' '}
              {item.label}
            </label>
          ))}
        </fieldset>

        <label className="form-label mt-3" htmlFor="notes">Uwagi</label>
        <textarea
          className="form-control"
          id="notes"
          rows="4"
          placeholder="Napisz, jakie ryby planujesz."
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
        />

        <div className="mt-3">
          <button className="btn btn-success me-2" type="submit">Wyślij</button>
          <button className="btn btn-outline-secondary" type="button" onClick={handleReset}>
            Wyczyść
          </button>
        </div>

        {status && (
          <div className={`alert alert-${status.type} mt-3`}>
            {status.text}
          </div>
        )}
      </form>
    </main>
  );
}

export default FormPage;