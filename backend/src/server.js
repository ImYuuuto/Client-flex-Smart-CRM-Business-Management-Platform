import express from "express";
import dotenv from "dotenv";
import errorHandler from "./middlewares/errorHandler.js";
import cors from "cors";
import cookieParser from "cookie-parser";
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

dotenv.config();
const PORT = process.env.PORT || 5001;
const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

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

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running at ${PORT}`);
});
