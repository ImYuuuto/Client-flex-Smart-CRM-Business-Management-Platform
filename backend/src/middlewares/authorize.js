import AppError from "../utils/AppError.js";

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError("UNAUTHORIZED", 401));
    }
    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError("FORBIDDEN", 403));
    }
    next();
  };
};

export default authorize;
