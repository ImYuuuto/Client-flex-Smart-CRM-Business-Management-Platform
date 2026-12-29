import AppError from "../utils/AppError.js";

export const rateLimit = ({ windowMs, perKey, totalLimit, key = (req) => req.ip }) => {
  const attempts = new Map();
  let windowEnd = 0;
  let total = 0;

  return (req, res, next) => {
    const now = Date.now();
    if (now >= windowEnd) {
      attempts.clear();
      windowEnd = now + windowMs;
      total = 0;
    }

    const requestKey = key(req);
    const count = attempts.get(requestKey) || 0;
    if (count >= perKey || total >= totalLimit) {
      res.set("Retry-After", String(Math.ceil((windowEnd - now) / 1000)));
      return next(new AppError("Too many requests. Please try again later.", 429));
    }

    attempts.set(requestKey, count + 1);
    total++;
    next();
  };
};
