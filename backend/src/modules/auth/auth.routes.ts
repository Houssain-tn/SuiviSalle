import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "../../config/db.js";
import { env } from "../../config/env.js";
import { requireAuth, AuthRequest } from "../../middleware/auth.js";

const router = Router();

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

router.post("/login", async (req, res) => {
  const payload = loginSchema.safeParse(req.body);
  if (!payload.success) return res.status(400).json(payload.error.flatten());

  const user = await prisma.user.findUnique({ where: { email: payload.data.email } });
  if (!user) return res.status(401).json({ message: "Identifiants invalides" });

  const isOk = await bcrypt.compare(payload.data.password, user.passwordHash);
  if (!isOk) return res.status(401).json({ message: "Identifiants invalides" });

  const token = jwt.sign({ sub: user.id, role: user.role }, env.jwtSecret, { expiresIn: "8h" });
  return res.json({ token, user: { id: user.id, fullName: user.fullName, role: user.role, email: user.email } });
});

router.get("/profile", requireAuth, async (req: AuthRequest, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.user!.sub } });
  if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });
  res.json({ id: user.id, fullName: user.fullName, role: user.role, email: user.email });
});

export default router;
