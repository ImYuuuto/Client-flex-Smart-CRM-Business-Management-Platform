import db from "../config/db.js";
import AppError from "../utils/AppError.js";

const limits = {
  users: 10,
  customers: 100,
  tasks: 200,
  deals: 200,
  notes: 500,
  activities: 500,
};

// Serialize creation for each company/resource within the single backend instance.
const creating = new Set();

export const limitCreation = (resource, handler) => {
  const limit = limits[resource];
  if (!limit) throw new Error("Unknown resource limit");

  return async (req, res, next) => {
    const companyId = req.user.company_id;
    const key = resource + ":" + companyId;
    if (creating.has(key)) {
      throw new AppError("Another record is being created. Please try again.", 429);
    }

    creating.add(key);
    try {
      const employeeFilter = resource === "users" ? " AND role = 'employee'" : "";
      const [[row]] = await db.execute(
        `SELECT COUNT(*) AS total FROM ${resource} WHERE company_id = ?${employeeFilter}`,
        [companyId],
      );
      if (Number(row.total) >= limit) {
        throw new AppError(`Company limit reached (${limit} ${resource === "users" ? "employees" : resource}).`, 409);
      }
      await handler(req, res, next);
    } finally {
      creating.delete(key);
    }
  };
};
