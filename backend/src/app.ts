import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import authRoutes from "./modules/auth/auth.routes.js";
import reservationRoutes from "./modules/reservations/reservations.routes.js";
import paymentRoutes from "./modules/payments/payments.routes.js";
import contractRoutes from "./modules/contracts/contracts.routes.js";
import maintenanceRoutes from "./modules/maintenance/maintenance.routes.js";
import reportingRoutes from "./modules/reporting/reporting.routes.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/contracts", contractRoutes);
app.use("/api/maintenance", maintenanceRoutes);
app.use("/api/reporting", reportingRoutes);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ message: "Erreur interne" });
});
