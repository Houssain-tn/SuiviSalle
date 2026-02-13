import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server.mjs';

test('creates reservation and detects overlap conflict', async () => {
  const app = createApp();
  await new Promise((resolve) => app.listen(0, resolve));
  const port = app.address().port;
  const base = `http://localhost:${port}`;

  const first = await fetch(`${base}/api/reservations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      roomId: 'elissa',
      clientName: 'Client A',
      eventType: 'Mariage',
      startAt: '2026-05-10T10:00:00.000Z',
      endAt: '2026-05-10T12:00:00.000Z',
      totalAmount: 5000,
      depositAmount: 1000
    })
  });
  assert.equal(first.status, 201);

  const overlap = await fetch(`${base}/api/reservations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      roomId: 'elissa',
      clientName: 'Client B',
      eventType: 'Conference',
      startAt: '2026-05-10T11:00:00.000Z',
      endAt: '2026-05-10T13:00:00.000Z',
      totalAmount: 3500
    })
  });
  assert.equal(overlap.status, 409);

  app.close();
});
