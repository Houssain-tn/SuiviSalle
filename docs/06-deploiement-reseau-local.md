# Déploiement réseau local

1. Héberger PostgreSQL sur serveur LAN.
2. Déployer backend (PM2/systemd) sur machine serveur.
3. Configurer reverse proxy Nginx (`/api` vers backend).
4. Builder frontend (`npm run build`) et servir via Nginx.
5. Ouvrir ports LAN nécessaires (80/443 + DB interne sécurisée).
6. Activer sauvegardes DB quotidiennes + rotation logs.
