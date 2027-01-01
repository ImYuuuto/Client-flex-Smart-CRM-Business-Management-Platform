import db from "../../config/db.js";
import env from "../../config/env.js";
import { isDemoCompany } from "../../middlewares/protectDemo.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import AppError from "../../utils/AppError.js";

// Find by ID
const findUserById = async (id) => {
  const [existing] = await db.execute(
    `SELECT
        u.id,
        u.company_id,
        u.name,
        u.email,
        u.role,
        u.is_active,
        c.name AS company_name,
        c.is_active AS company_active
     FROM users u
     INNER JOIN companies c ON u.company_id = c.id
     WHERE u.id = ?`,
    [id],
  );

  return existing;
};

// REGISTER COMPANY

export const registerUser = async (data) => {
  const { company, admin } = data;

  const hashedPassword = await bcrypt.hash(
    admin.password,
    env.BCRYPT_SALT_ROUNDS,
  );
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // check if the admin already exist
    const [users] = await connection.execute(
      "SELECT id FROM users WHERE email = ? ",
      [admin.email],
    );

    if (users.length > 0) {
      throw new AppError("EMAIL_ALREADY_EXISTS", 409);
    }

    // inset company

    const [companyResult] = await connection.execute(
      `INSERT INTO companies (name, email, phone, address, city)
       VALUES (?, ?, ?, ?, ?)`,
      [
        company.name,
        company.email,
        company.phone || null,
        company.address || null,
        company.city || null,
      ],
    );

    const companyId = companyResult.insertId;

    // insert admin
    const [adminResult] = await connection.execute(
      `INSERT INTO users (company_id, name, email, password, role, phone)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        companyId,
        admin.name,
        admin.email,
        hashedPassword,
        "admin",
        admin.phone || null,
      ],
    );

    // confirm commit
    await connection.commit();

    return {
      id: adminResult.insertId,
      company_id: companyId,
      name: admin.name,
      email: admin.email,
      role: "admin",
    };
  } catch (error) {
    await connection.rollback();
    if (error.code === "ER_DUP_ENTRY") {
      throw new AppError("EMAIL_ALREADY_EXISTS", 409);
    }

    throw error;
  } finally {
    connection.release();
  }
};

// LOGIN

export const loginUser = async ({ email, password }) => {
  const [users] = await db.execute(
    `SELECT
        u.id,
        u.company_id,
        u.name,
        u.email,
        u.password,
        u.role,
        u.is_active,
        u.token_version,
        c.name AS company_name,
        c.is_active AS company_active
     FROM users u
     INNER JOIN companies c ON u.company_id = c.id
     WHERE u.email = ?`,
    [email],
  );

  if (users.length === 0) {
    throw new AppError("INVALID_CREDENTIALS", 401);
  }

  const user = users[0];
  const validPassword = await bcrypt.compare(password, user.password);

  if (!validPassword) {
    throw new AppError("INVALID_CREDENTIALS", 401);
  }

  if (!user.is_active || !user.company_active) {
    throw new AppError("ACCOUNT_DISABLED", 403);
  }

  const token = jwt.sign(
    {
      id: user.id,
      company_id: user.company_id,
      role: user.role,
      token_version: user.token_version,
    },
    env.JWT_SECRET,
    {
      algorithm: "HS256",
      expiresIn: env.JWT_EXPIRES_IN,
    },
  );

  const {
    password: _,
    is_active,
    company_active,
    token_version,
    ...safeUser
  } = user;

  return {
    token,
    user: { ...safeUser, is_demo: isDemoCompany(safeUser.company_id) },
  };
};

// GET CURRENT USER

export const getCurrentUser = async (id) => {
  const existing = await findUserById(id);

  if (existing.length === 0) {
    throw new AppError("USER_NOT_FOUND", 404);
  }

  const user = existing[0];

  if (!user.is_active || !user.company_active) {
    throw new AppError("ACCOUNT_DISABLED", 403);
  }

  const { is_active, company_active, ...safeUser } = user;

  return { ...safeUser, is_demo: isDemoCompany(safeUser.company_id) };
};

// CHANGE PERSONAL PASSWORD

export const changeUserPassword = async (
  { currentPassword, newPassword },
  user,
) => {
  const [rows] = await db.execute(
    `SELECT u.password
     FROM users u
     INNER JOIN companies c ON u.company_id = c.id
     WHERE u.id = ? AND u.company_id = ? AND u.token_version = ?
       AND u.is_active = 1 AND c.is_active = 1`,
    [user.id, user.company_id, user.token_version],
  );

  if (!rows.length) {
    throw new AppError("Session expired. Please log in again.", 401);
  }

  if (!(await bcrypt.compare(currentPassword, rows[0].password))) {
    throw new AppError("Current password is incorrect", 400);
  }

  const hashedPassword = await bcrypt.hash(newPassword, env.BCRYPT_SALT_ROUNDS);

  // Only the session version that was verified can change the password.
  const [result] = await db.execute(
    `UPDATE users
     SET password = ?, token_version = token_version + 1
     WHERE id = ? AND company_id = ? AND token_version = ? AND is_active = 1
       AND EXISTS (
         SELECT 1 FROM companies
         WHERE companies.id = users.company_id AND is_active = 1
       )`,
    [hashedPassword, user.id, user.company_id, user.token_version],
  );

  if (result.affectedRows !== 1) {
    throw new AppError("Session expired. Please log in again.", 401);
  }
};
