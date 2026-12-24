import db from "../../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import AppError from "../../utils/AppError.js";

// FIND USER BY EMAIL

const findUserByEmail = async (email) => {
  const [existing] = await db.execute("SELECT id FROM users WHERE email = ?", [
    email,
  ]);

  return existing;
};
const findUserById = async (id) => {
  const [existing] = await db.execute(
    `SELECT
        u.id,
        u.company_id,
        u.name,
        u.email,
        u.role,
        u.is_active,
        c.is_active AS company_active
     FROM users u
     INNER JOIN companies c ON u.company_id = c.id
     WHERE u.id = ?`,
    [id],
  );

  return existing;
};

// REGISTER COMPANY

export const registerCompany = async (data) => {
  const { companyName, name, email, password } = data;

  const existing = findUserByEmail(email);
  if (existing.length > 0) {
    throw new AppError("EMAIL_ALREADY_EXISTS", 409);
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [companyResult] = await connection.execute(
      `INSERT INTO companies (name, email) VALUES (?, ?)`,
      [companyName, email],
    );

    const companyId = companyResult.insertId;

    const [userResult] = await connection.execute(
      `INSERT INTO users
         (company_id, name, email, password, role)
       VALUES (?, ?, ?, ?, 'admin')`,
      [companyId, name, email, hashedPassword],
    );

    await connection.commit();

    const user = {
      id: userResult.insertId,
      company_id: companyId,
      name,
      email,
      role: "admin",
    };

    const token = jwt.sign(
      {
        id: user.id,
        company_id: user.company_id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
      },
    );

    return {
      token,
      user,
    };
  } catch (error) {
    await connection.rollback();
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
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    },
  );

  const { password: _, is_active, company_active, ...safeUser } = user;

  return {
    token,
    user: safeUser,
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

  return safeUser;
};
