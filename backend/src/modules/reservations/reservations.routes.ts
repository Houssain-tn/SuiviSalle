import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../config/db.js";
import { AuthRequest, requireAuth } from "../../middleware/auth.js";

const router = Router();

const reservationSchema = z.object({
  roomId: z.string(),
  clientId: z.string(),
  eventType: z.string().min(2),
  guestCount: z.number().int().positive(),
  startAt: z.string().datetime(),
  endAt: z.string().datetime(),
  totalAmount: z.number().positive(),
  depositAmount: z.number().nonnegative()
});

router.get("/availability", requireAuth, async (req, res) => {
  const roomId = String(req.query.roomId);
  const startAt = new Date(String(req.query.startAt));
  const endAt = new Date(String(req.query.endAt));

  const overlap = await prisma.reservation.count({
    where: {
      roomId,
      status: { in: ["EN_ATTENTE", "CONFIRMEE"] },
      startAt: { lt: endAt },
      endAt: { gt: startAt }
    }
  });

  res.json({ available: overlap === 0 });
});

router.post("/", requireAuth, async (req: AuthRequest, res) => {
  const parsed = reservationSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const startAt = new Date(parsed.data.startAt);
  const endAt = new Date(parsed.data.endAt);
  const conflicts = await prisma.reservation.count({
    where: {
      roomId: parsed.data.roomId,
      status: { in: ["EN_ATTENTE", "CONFIRMEE"] },
      startAt: { lt: endAt },
      endAt: { gt: startAt }
    }
  });
  if (conflicts > 0) return res.status(409).json({ message: "Salle indisponible sur ce créneau" });

  const reservation = await prisma.reservation.create({
    data: {
      ...parsed.data,
      startAt,
      endAt,
      createdById: req.user!.sub
    }
  });

  res.status(201).json(reservation);
});

router.get("/", requireAuth, async (_req, res) => {
  const data = await prisma.reservation.findMany({ include: { room: true, client: true, payments: true } });
  res.json(data);
});

export default router;
