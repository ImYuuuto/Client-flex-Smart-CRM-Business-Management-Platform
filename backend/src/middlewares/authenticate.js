import { verifyToken } from "./jwtTokenValidation.js";

const authenticate = (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      throw new AppError("UNAUTHORIZED", 401);
    }

    const decoded = verifyToken(token);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

export default authenticate;