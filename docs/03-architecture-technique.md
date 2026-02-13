# Architecture technique

## Stack
- **Frontend**: React + TypeScript + Vite + CSS variables (dark/light).
- **Backend**: Node.js + Express + TypeScript.
- **ORM/DB**: Prisma + PostgreSQL.
- **Auth**: JWT (access token), bcrypt pour hash mot de passe.
- **PDF**: endpoint prêt pour génération PDF (lib à brancher `pdfkit`/`puppeteer`).

## Découpage backend
- `config` : env, db.
- `middleware` : auth, erreurs.
- `modules/*` : route + service par domaine.

## Découpage frontend
- `features` : écrans métiers.
- `components` : UI réutilisable.
- `services` : client API.
- `styles` : thème global.

## Sécurité
- Helmet + CORS.
- Validation via Zod.
- RBAC middleware.
- Jamais de mot de passe en clair.
