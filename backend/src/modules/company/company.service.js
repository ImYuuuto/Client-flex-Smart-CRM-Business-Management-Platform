import db from "../../config/db.js";
import AppError from "../../utils/AppError.js";

export const getCompanySettings = async (user) => {
  const [rows] = await db.execute(
    "SELECT name, email, phone, city, address FROM companies WHERE id = ?",
    [user.company_id],
  );

  if (!rows.length) throw new AppError("Company not found", 404);
  return rows[0];
};

export const updateCompanySettings = async (data, user) => {
  const [existing] = await db.execute(
    "SELECT id FROM companies WHERE email = ? AND id <> ? LIMIT 1",
    [data.email, user.company_id],
  );

  if (existing.length) throw new AppError("Company email already exists", 409);

  try {
    await db.execute(
      `UPDATE companies
       SET name = ?, email = ?, phone = ?, city = ?, address = ?
       WHERE id = ?`,
      [
        data.name,
        data.email,
        data.phone || null,
        data.city || null,
        data.address || null,
        user.company_id,
      ],
    );
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      throw new AppError("Company email already exists", 409);
    }
    throw error;
  }

  return getCompanySettings(user);
};
