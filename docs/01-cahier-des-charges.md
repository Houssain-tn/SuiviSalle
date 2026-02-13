# Cahier des charges — SuiviSalle

## 1. Présentation du projet
SuiviSalle est une application web de gestion intégrée pour **Palais Elissa** et **Palais Hannibal**.
Objectif: piloter réservations, contrats, paiements, maintenance et reporting dans une interface unique.

## 2. Périmètre fonctionnel
- Authentification et autorisation multi-rôles (`admin`, `gestionnaire`, `comptable`, `receptionnaire`).
- Gestion des réservations avec contrôle de disponibilité des salles.
- Gestion financière (acompte, échéancier, reste à payer, statut de paiement).
- Génération de contrats PDF personnalisés.
- Planning visuel et rappels automatiques (J-7, H-48).
- Suivi maintenance (ticket, priorité, assignation, historique).
- Reporting (CA, taux d’occupation, répartition revenus par salle/type d’événement).
- Export CSV/Excel.

## 3. Acteurs et rôles
- **Admin**: paramétrage global, gestion utilisateurs, audit.
- **Gestionnaire**: gestion planning, validation réservations, maintenance.
- **Comptable**: saisie paiements, suivi impayés, exports financiers.
- **Réceptionnaire**: création demandes, relation client, consultation planning.

## 4. Exigences non-fonctionnelles
- Interface responsive, moderne, dark/light mode.
- Sécurité: hash des mots de passe, JWT, RBAC, validation des entrées.
- Journalisation des actions critiques.
- Architecture modulaire et testable.
- Internationalisation prête (FR par défaut, extension langues future).

## 5. Règles métier clés
1. Une salle ne peut pas avoir deux réservations validées qui se chevauchent.
2. La réservation passe à `CONFIRMEE` uniquement si acompte ≥ minimum configuré.
3. Contrat PDF généré depuis la réservation validée.
4. Notifications automatiques sur jalons temporels.
5. Ticket maintenance prioritaire bloque potentiellement la salle selon configuration.

## 6. API métier
- `/api/auth`: login/refresh/profile.
- `/api/reservations`: CRUD + vérification disponibilité.
- `/api/payments`: saisie paiements + échéancier.
- `/api/contracts`: génération/téléchargement PDF.
- `/api/maintenance`: création/assignation/fermeture tickets.
- `/api/reporting`: agrégats CA, occupation, exports.

## 7. Livrables
1. Documentation fonctionnelle et technique.
2. Schéma base de données relationnelle.
3. Backend REST API Node.js + PostgreSQL.
4. Frontend React TypeScript responsive.
5. Tests unitaires/intégration.
6. Guide déploiement local réseau.
