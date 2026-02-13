# SuiviSalle

Application professionnelle de gestion des salles **Palais Elissa** et **Palais Hannibal**.

## Structure
- `docs/` : cahier des charges, architecture, DB, installation, déploiement, manuel.
- `backend/` : API REST Node.js/Express + Prisma/PostgreSQL.
- `frontend/` : interface React TypeScript responsive, dark/light mode.

## Démarrage rapide
Voir `docs/04-guide-installation.md`.

## Ports par défaut
- Frontend: `http://localhost:5174`
- Backend API: `http://localhost:4000`
- PostgreSQL: `localhost:5432`


## Mode sans npm registry (fallback)
Si `npm install` échoue (ex: 403 registry), lancez une version exécutable sans dépendances:

```bash
node lite-app/server.mjs
```

URL: `http://localhost:4174`
