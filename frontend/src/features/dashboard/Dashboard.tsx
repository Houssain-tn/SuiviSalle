export function Dashboard() {
  return (
    <section className="card">
      <h2>Dashboard financier</h2>
      <ul>
        <li>CA mensuel: dynamique via API `/api/reporting/dashboard`</li>
        <li>Taux occupation par salle</li>
        <li>Répartition revenus par type d’événement</li>
      </ul>
    </section>
  );
}
