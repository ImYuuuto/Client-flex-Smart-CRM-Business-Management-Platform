import { z } from "zod";

export const dashboardPeriodSchema = z
  .enum(["7d", "30d", "90d", "all"])
  .default("30d");
