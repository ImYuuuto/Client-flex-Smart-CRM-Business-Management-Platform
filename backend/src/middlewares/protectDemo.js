import env from "../config/env.js";
import AppError from "../utils/AppError.js";

export const isDemoCompany = (companyId) => Number(companyId) === env.DEMO_COMPANY_ID;

export default function protectDemo(req, res, next) {
  if (isDemoCompany(req.user.company_id) && !["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    throw new AppError("Demo accounts are read-only. Register a company to make changes.", 403);
  }
  next();
}
