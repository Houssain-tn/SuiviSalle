import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../config/db.js";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();

const paymentSchema = z.object({
  reservationId: z.string(),
  amount: z.number().positive(),
  method: z.string(),
  paidAt: z.string().datetime()
});

router.post("/", requireAuth, async (req, res) => {
  const parsed = paymentSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const payment = await prisma.payment.create({
    data: { ...parsed.data, paidAt: new Date(parsed.data.paidAt) }
  });
  res.status(201).json(payment);
});

export default router;
