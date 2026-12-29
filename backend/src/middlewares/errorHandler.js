import { ZodError } from "zod";

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const databaseUnavailable = ["ECONNRESET", "ECONNREFUSED", "ETIMEDOUT", "EPIPE", "PROTOCOL_CONNECTION_LOST", "ER_CON_COUNT_ERROR", "ER_SERVER_SHUTDOWN"].includes(err.code)
    || err.message === "Queue limit reached.";
  const statusCode = databaseUnavailable ? 503 : err instanceof ZodError ? 400 : err.statusCode || err.status || 500;
  const message = databaseUnavailable ? "Database temporarily unavailable. Please try again." : err instanceof ZodError
    ? err.issues[0]?.message || "Invalid input"
    : err.isOperational
      ? err.message
      : statusCode === 400 ? "Invalid request" : "Internal server error";

  if (statusCode >= 500) {
    console.error("Request failed:", { status: statusCode, code: err.code || err.name });
  }

  res.status(statusCode).json({ success: false, message });
};

export default errorHandler;
