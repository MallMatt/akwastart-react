function PlantsPage() {
  return (
    <main className="container py-4">
      <h1 className="section-title">Rośliny i układ zbiornika</h1>

      <div className="tip-box">
        <strong>Porada:</strong>
        <p className="mb-0">
          Wysokie rośliny daj z tyłu, a niskie z przodu.
          Akwarium będzie wyglądało naturalniej.
        </p>
      </div>

      <p>
        Rośliny poprawiają wygląd akwarium i pomagają ograniczać glony,
        bo konkurują o składniki odżywcze.
      </p>

      <p>
        Do prostego akwarium pasują anubiasy, mchy, kryptokoryny i nurzańce.
        Nie wymagają trudnej pielęgnacji.
      </p>

      <div className="clear-after"></div>

      <div className="row g-4 mt-3">
        <div className="col-md-5">
          <img
            className="card img-fluid"
            src={`${import.meta.env.BASE_URL}zdjecia/zdjecie4.jpg`}
            alt="Rośliny akwariowe"
          />
        </div>

        <div className="col-md-7">
          <h2>Plan sadzenia</h2>
          <ol>
            <li>Najpierw umyj żwir albo piasek.</li>
            <li>Posadź rośliny przed wlaniem całej wody.</li>
            <li>Nie zakopuj kłącza anubiasa.</li>
            <li>Po starcie świeć krócej, około 6 godzin dziennie.</li>
            <li>Po posadzeniu delikatnie uzupełnij wodę, aby nie wypłukać podłoża.</li>
            <li>Regularnie obserwuj wzrost roślin i w razie potrzeby stosuj odpowiednie nawozy.</li>
          </ol>
        </div>
      </div>
    </main>
  );
}

export default PlantsPage;