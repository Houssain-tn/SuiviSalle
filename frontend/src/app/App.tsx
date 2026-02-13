import { useMemo, useState } from "react";
import { Dashboard } from "../features/dashboard/Dashboard";
import { ReservationPanel } from "../features/reservations/ReservationPanel";
import { MaintenancePanel } from "../features/maintenance/MaintenancePanel";

export function App() {
  const [dark, setDark] = useState(false);
  const modeClass = useMemo(() => (dark ? "theme-dark" : "theme-light"), [dark]);

  return (
    <div className={modeClass}>
      <header className="header">
        <h1>SuiviSalle — Palais Elissa & Palais Hannibal</h1>
        <button onClick={() => setDark((v) => !v)}>{dark ? "Mode clair" : "Mode sombre"}</button>
      </header>
      <main className="grid">
        <Dashboard />
        <ReservationPanel />
        <MaintenancePanel />
      </main>
    </div>
  );
}
