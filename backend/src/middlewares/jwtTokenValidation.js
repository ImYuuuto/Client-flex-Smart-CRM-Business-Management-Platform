import jwt from "jsonwebtoken";
import env from "../config/env.js";
import { jwtSchema } from "../validation/jwtSchema.js";
import AppError from "../utils/AppError.js";

export const verifyToken = (token) => {
  let decoded;
  try {
    decoded = jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      throw new AppError("Session expired or invalid. Please log in again.", 401);
    }
    throw error;
  }

  const result = jwtSchema.safeParse(decoded);
  if (!result.success) {
    throw new AppError("INVALID_TOKEN_PAYLOAD", 401);
  }

  return result.data;
};
