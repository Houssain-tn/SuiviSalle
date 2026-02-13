import { Router } from "express";
import { prisma } from "../../config/db.js";
import { requireAuth } from "../../middleware/auth.js";

const router = Router();

router.post("/:reservationId/generate", requireAuth, async (req, res) => {
  const reservationId = req.params.reservationId;
  const reservation = await prisma.reservation.findUnique({ where: { id: reservationId }, include: { client: true, room: true } });
  if (!reservation) return res.status(404).json({ message: "Réservation introuvable" });

  const pdfUrl = `/contracts/${reservation.id}.pdf`;
  const contract = await prisma.contract.upsert({
    where: { reservationId },
    update: { pdfUrl },
    create: { reservationId, pdfUrl }
  });

  res.json({ contract, message: "Contrat généré (placeholder PDF)" });
});

export default router;
