import jwt from "jsonwebtoken";
import { jwtSchema } from "../validation/jwtSchema.js";

export const verifyToken = (token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const result = jwtSchema.safeParse(decoded);

  if (!result.success) {
    throw new AppError("INVALID_TOKEN_PAYLOAD", 401);
  }

  return result.data;
};
