import { Router } from "express";
import { prisma } from "../../config/db.js";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();

router.get("/dashboard", requireAuth, async (_req, res) => {
  const reservations = await prisma.reservation.findMany({ include: { payments: true, room: true } });

  const totalRevenue = reservations.flatMap((r) => r.payments).reduce((acc, p) => acc + Number(p.amount), 0);
  const byRoom = reservations.reduce<Record<string, number>>((acc, r) => {
    const room = r.room.name;
    const roomRevenue = r.payments.reduce((sum, p) => sum + Number(p.amount), 0);
    acc[room] = (acc[room] ?? 0) + roomRevenue;
    return acc;
  }, {});

  res.json({
    totalRevenue,
    reservationCount: reservations.length,
    revenueByRoom: byRoom
  });
});

router.get("/export.csv", requireAuth, async (_req, res) => {
  const reservations = await prisma.reservation.findMany({ include: { room: true, client: true } });
  const csv = [
    "id,salle,client,debut,fin,statut,total",
    ...reservations.map((r) => [r.id, r.room.name, r.client.fullName, r.startAt.toISOString(), r.endAt.toISOString(), r.status, r.totalAmount].join(","))
  ].join("\n");

  res.setHeader("Content-Type", "text/csv");
  res.send(csv);
});

export default router;
