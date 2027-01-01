import { verifyToken } from "./jwtTokenValidation.js";
import db from "../config/db.js";
import AppError from "../utils/AppError.js";
import protectDemo from "./protectDemo.js";

const authenticate = async (req, res, next) => {
  const token = req.cookie8s?.token;

  if (!token) {
    throw new AppError("Unauthorized", 401);
  }

  const decoded = verifyToken(token);

  const [rows] = await db.query(
    `SELECT u.id,
            u.company_id,
            u.role,
            u.is_active,
            u.token_version,
            c.is_active AS company_active
     FROM users u
     INNER JOIN companies c ON u.company_id = c.id
     WHERE u.id = ? AND u.company_id = ?`,
    [decoded.id, decoded.company_id],
  );

  const user = rows[0];

  if (user && decoded.token_version !== user.token_version) {
    throw new AppError("Session expired. Please log in again.", 401);
  }

  if (!user || !user.is_active || !user.company_active) {
    throw new AppError("Account unavailable or inactive", 401);
  }

  req.user = {
    id: user.id,
    company_id: user.company_id,
    role: user.role,
    token_version: user.token_version,
  };

  protectDemo(req, res, next);
};

export default authenticate;
