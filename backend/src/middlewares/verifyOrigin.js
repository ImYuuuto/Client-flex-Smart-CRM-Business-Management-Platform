import env from "../config/env.js";
import AppError from "../utils/AppError.js";

export default function verifyOrigin(req, res, next) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();

  const origin = req.get("Origin");
  if (origin === env.CLIENT_URL || (!origin && env.NODE_ENV !== "production")) {
    return next();
  }

  throw new AppError("Request origin is not allowed", 403);
}
