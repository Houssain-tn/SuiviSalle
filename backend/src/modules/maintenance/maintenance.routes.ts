import { Router } from "express";
import { z } from "zod";
import { prisma } from "../../config/db.js";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();

const ticketSchema = z.object({
  roomId: z.string(),
  title: z.string().min(3),
  description: z.string().min(5),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
  assignedTo: z.string().optional()
});

router.post("/", requireAuth, async (req, res) => {
  const parsed = ticketSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());

  const ticket = await prisma.maintenanceTicket.create({ data: parsed.data });
  res.status(201).json(ticket);
});

router.get("/", requireAuth, async (_req, res) => {
  const tickets = await prisma.maintenanceTicket.findMany({ include: { logs: true, room: true } });
  res.json(tickets);
});

export default router;
