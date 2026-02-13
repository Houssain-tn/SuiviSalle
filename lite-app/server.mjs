import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export function createApp() {
  const rooms = [
    { id: 'elissa', name: 'Palais Elissa', capacity: 500 },
    { id: 'hannibal', name: 'Palais Hannibal', capacity: 700 }
  ];
  const reservations = [];
  const payments = [];

  const send = (res, status, data, headers = {}) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...headers });
    res.end(JSON.stringify(data));
  };

  const parseBody = (req) =>
    new Promise((resolve, reject) => {
      let raw = '';
      req.on('data', (c) => (raw += c));
      req.on('end', () => {
        try {
          resolve(raw ? JSON.parse(raw) : {});
        } catch {
          reject(new Error('Invalid JSON body'));
        }
      });
      req.on('error', reject);
    });

  const overlaps = (aStart, aEnd, bStart, bEnd) => aStart < bEnd && aEnd > bStart;

  return createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
      });
      return res.end();
    }

    res.setHeader('Access-Control-Allow-Origin', '*');

    if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { ok: true });
    if (req.method === 'GET' && url.pathname === '/api/rooms') return send(res, 200, rooms);
    if (req.method === 'GET' && url.pathname === '/api/reservations') return send(res, 200, reservations);

    if (req.method === 'POST' && url.pathname === '/api/reservations') {
      try {
        const b = await parseBody(req);
        const required = ['roomId', 'clientName', 'eventType', 'startAt', 'endAt', 'totalAmount'];
        for (const f of required) if (!b[f]) return send(res, 400, { message: `Champ requis: ${f}` });

        const startAt = new Date(b.startAt);
        const endAt = new Date(b.endAt);
        if (!(startAt instanceof Date) || Number.isNaN(startAt.valueOf()) || Number.isNaN(endAt.valueOf()) || startAt >= endAt) {
          return send(res, 400, { message: 'Dates invalides' });
        }

        const conflict = reservations.some((r) =>
          r.roomId === b.roomId && ['EN_ATTENTE', 'CONFIRMEE'].includes(r.status) && overlaps(startAt, endAt, new Date(r.startAt), new Date(r.endAt))
        );
        if (conflict) return send(res, 409, { message: 'Salle indisponible sur ce créneau' });

        const reservation = {
          id: `res_${Date.now()}`,
          roomId: b.roomId,
          clientName: b.clientName,
          phone: b.phone ?? '',
          eventType: b.eventType,
          guestCount: Number(b.guestCount ?? 0),
          startAt: startAt.toISOString(),
          endAt: endAt.toISOString(),
          totalAmount: Number(b.totalAmount),
          depositAmount: Number(b.depositAmount ?? 0),
          status: Number(b.depositAmount ?? 0) > 0 ? 'CONFIRMEE' : 'EN_ATTENTE'
        };
        reservations.push(reservation);
        return send(res, 201, reservation);
      } catch (e) {
        return send(res, 400, { message: e.message });
      }
    }

    if (req.method === 'POST' && url.pathname === '/api/payments') {
      try {
        const b = await parseBody(req);
        const reservation = reservations.find((r) => r.id === b.reservationId);
        if (!reservation) return send(res, 404, { message: 'Réservation introuvable' });
        const payment = {
          id: `pay_${Date.now()}`,
          reservationId: reservation.id,
          amount: Number(b.amount ?? 0),
          method: b.method ?? 'CASH',
          paidAt: new Date().toISOString()
        };
        if (payment.amount <= 0) return send(res, 400, { message: 'Montant invalide' });
        payments.push(payment);
        return send(res, 201, payment);
      } catch (e) {
        return send(res, 400, { message: e.message });
      }
    }

    if (req.method === 'GET' && url.pathname === '/api/reporting/dashboard') {
      const totalRevenue = payments.reduce((a, p) => a + p.amount, 0);
      const revenueByRoom = {};
      for (const p of payments) {
        const r = reservations.find((x) => x.id === p.reservationId);
        if (!r) continue;
        revenueByRoom[r.roomId] = (revenueByRoom[r.roomId] ?? 0) + p.amount;
      }
      return send(res, 200, { totalRevenue, reservationCount: reservations.length, revenueByRoom });
    }

    const indexPath = join(__dirname, 'public', url.pathname === '/' ? 'index.html' : url.pathname.slice(1));
    if (existsSync(indexPath)) {
      const content = readFileSync(indexPath);
      const type = indexPath.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8';
      res.writeHead(200, { 'Content-Type': type });
      return res.end(content);
    }

    send(res, 404, { message: 'Not found' });
  });
}

const port = Number(process.env.PORT ?? 4174);
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const app = createApp();
  app.listen(port, () => console.log(`SuiviSalle lite running on http://localhost:${port}`));
}
