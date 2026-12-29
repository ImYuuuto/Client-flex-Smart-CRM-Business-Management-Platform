import { dashboardPeriodSchema } from "../../validation/dashboardSchema.js";
import AppError from "../../utils/AppError.js";
import * as dashboardService from "./dashboard.service.js";

export const getDashboard = async (req, res) => {
  const result = dashboardPeriodSchema.safeParse(req.query.period);
  if (!result.success) throw new AppError("Invalid dashboard period", 400);

  const data = await dashboardService.getDashboard(result.data, req.user);
  res.status(200).json({ success: true, data });
};
