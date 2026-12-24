import express from "express";
import { login, register, getMe, logout } from "./auth.controller.js";
import { validate } from "../../middlewares/validate.js";
import { loginSchema } from "../../validation/loginSchema.js";
import { registerSchema } from "../../validation/registerSchema.js";
import authenticate from "../../middlewares/authenticate.js";
import authorize from "../../middlewares/authorize.js";

const router = express.Router();

// Public routes
router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/logout", logout);

// Private routes
router.get("/me", authenticate, getMe);

router.get(
  "/admin-test",
  authenticate,
  authorize("admin"),
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: "Admin access granted",
      data: req.user,
    });
  }
);
export default router;
