# Schéma base de données (PostgreSQL)

## Tables principales
- `users` : comptes et rôles.
- `rooms` : Palais Elissa / Palais Hannibal.
- `clients` : informations clients.
- `reservations` : dossier réservation.
- `payment_schedules` : échéances prévues.
- `payments` : encaissements effectifs.
- `contracts` : contrats générés.
- `maintenance_tickets` : incidents techniques.
- `maintenance_logs` : historique interventions.
- `notifications` : rappels envoyés.

## Relations
- `users (1) -> (N) reservations` (créateur)
- `clients (1) -> (N) reservations`
- `rooms (1) -> (N) reservations`
- `reservations (1) -> (N) payments`
- `reservations (1) -> (N) payment_schedules`
- `reservations (1) -> (1) contracts`
- `rooms (1) -> (N) maintenance_tickets`

## Contraintes importantes
- Unique: `users.email`.
- Check: `amount_paid <= total_amount` (logique applicative + calcul agrégé).
- Index: `reservations(room_id, start_at, end_at)` pour disponibilité.
- Soft-delete optionnel via `deleted_at` (non activé dans MVP).
