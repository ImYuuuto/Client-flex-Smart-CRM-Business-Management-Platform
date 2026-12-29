import db from "../../config/db.js";
import env from "../../config/env.js";
import AppError from "../../utils/AppError.js";
import bcrypt from "bcrypt";

const employeeFields = `
    id, company_id, name, email, role,
    phone, is_active, created_at, updated_at
`;

// HELPER FUNCTION TO HASH PASSWORD===================================================================
const hashPassword = async (password) => {
  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new AppError("Password exceeds 72 bytes", 400);
  }

  return bcrypt.hash(password, env.BCRYPT_SALT_ROUNDS);
};

// DUPLICATION EMAIL HANDLER==========================================================================
const handleDuplicateEmail = (error) => {
  if (error.code === "ER_DUP_ENTRY") {
    throw new AppError("Email is already in use", 409);
  }

  throw error;
};

// GET ALL EMPLOYEES==================================================================================
export const getEmployees = async (user) => {
  const [rows] = await db.query(
    `SELECT ${employeeFields}
         FROM users
         WHERE company_id = ?
         AND role = 'employee'
         ORDER BY created_at DESC`,
    [user.company_id],
  );

  return rows;
};

// GET EMPLOYEE BY ITS ID==============================================================================
export const getEmployeeById = async (id, user) => {
  const [rows] = await db.query(
    `SELECT ${employeeFields}
         FROM users
         WHERE id = ?
         AND company_id = ?
         AND role = 'employee'`,
    [id, user.company_id],
  );

  if (rows.length === 0) {
    throw new AppError("Employee not found", 404);
  }

  return rows[0];
};

// CREATE EMPLOYEE=====================================================================================
export const createEmployee = async (data, user) => {
  const hashedPassword = await hashPassword(data.password);

  try {
    const [result] = await db.query(
      `INSERT INTO users
            (company_id, name, email, password, role, phone)
            VALUES (?, ?, ?, ?, 'employee', ?)`,
      [
        user.company_id,
        data.name,
        data.email,
        hashedPassword,
        data.phone || null,
      ],
    );

    return await getEmployeeById(result.insertId, user);
  } catch (error) {
    handleDuplicateEmail(error);
  }
};

// Update employee information=========================================================================
export const updateEmployee = async (id, data, user) => {
  await getEmployeeById(id, user);

  try {
    await db.query(
      `UPDATE users
             SET name = ?, email = ?, phone = ?
             WHERE id = ?
             AND company_id = ?
             AND role = 'employee'`,
      [data.name, data.email, data.phone || null, id, user.company_id],
    );

    return await getEmployeeById(id, user);
  } catch (error) {
    handleDuplicateEmail(error);
  }
};

//Activate or deactivate employee======================================================================
export const updateEmployeeStatus = async (id, data, user) => {
  await getEmployeeById(id, user);

  const isActive = data.is_active ? 1 : 0;

  await db.query(
    `UPDATE users
     SET token_version = token_version +
         CASE
           WHEN is_active = 1 AND ? = 0 THEN 1
           ELSE 0
         END,
         is_active = ?
     WHERE id = ?
     AND company_id = ?
     AND role = 'employee'`,
    [isActive, isActive, id, user.company_id],
  );

  return await getEmployeeById(id, user);
};

//Reset employee password==============================================================================
export const resetEmployeePassword = async (id, data, user) => {
  await getEmployeeById(id, user);

  const hashedPassword = await hashPassword(data.password);

  await db.execute(
    `UPDATE users
   SET password = ?,
       token_version = token_version + 1
   WHERE id = ?
   AND company_id = ?
   AND role = 'employee'`,
    [hashedPassword, id, user.company_id],
  );
};
