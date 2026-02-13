# Installation

## Prérequis
- Node.js 20+
- PostgreSQL 14+

## Backend
```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate dev --name init
npm run dev
```

## Frontend
```bash
cd frontend
npm install
npm run dev -- --port 5174
```


## Ports vérifiés (configuration par défaut)
- Frontend: `http://localhost:5174`
- Backend API: `http://localhost:4000`
- PostgreSQL: `localhost:5432`

## Variables d’environnement backend
- `DATABASE_URL`
- `JWT_SECRET`
- `PORT`
- `CORS_ORIGIN`


> Note: le frontend est verrouillé sur le port **5174** (`strictPort`) pour éviter tout conflit avec une app existante sur `localhost:5173`.
