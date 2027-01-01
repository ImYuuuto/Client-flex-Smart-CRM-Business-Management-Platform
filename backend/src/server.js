import express from "express";
import env from "./config/env.js";
import pool from "./config/db.js";
import errorHandler from "./middlewares/errorHandler.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import verifyOrigin from "./middlewares/verifyOrigin.js";
import authRoutes from "./modules/auth/auth.routes.js";
import healthRoutes from "./modules/health/health.routes.js";
import taskRoutes from "./modules/tasks/tasks.routes.js";
import customerRoutes from "./modules/customers/customers.routes.js";
import employeeRoutes from "./modules/employees/employees.routes.js";
import dealsRoutes from "./modules/deals/deals.routes.js";
import notesRoutes from "./modules/notes/notes.routes.js";
import activitiesRoutes from "./modules/activities/activities.routes.js";
import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";
import contactRoutes from "./modules/contact/contact.routes.js";
import companyRoutes from "./modules/company/company.routes.js";

const PORT = env.PORT;
const app = express();

app.disable("x-powered-by");
if (env.TRUST_PROXY_HOPS > 0) app.set("trust proxy", env.TRUST_PROXY_HOPS);

app.use("/api", (req, res, next) => {
  res.set({
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
  });
  next();
});

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  }),
);

app.use("/api", verifyOrigin);
app.use(express.json());
app.use(cookieParser());

app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/deals", dealsRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/activities", activitiesRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/company", companyRoutes);

app.use(errorHandler);

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running at ${PORT}`);
});

const shutdown = () => {
  const timeout = setTimeout(() => process.exit(1), 10000);
  timeout.unref();
  server.close(async () => {
    try {
      await pool.end();
      clearTimeout(timeout);
    } catch {
      process.exitCode = 1;
    }
  });
};

process.once("SIGTERM", shutdown);
process.once("SIGINT", shutdown);
