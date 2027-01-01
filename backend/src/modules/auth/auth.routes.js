import express from "express";
import {
  login,
  register,
  getMe,
  logout,
  changePassword,
} from "./auth.controller.js";
import { validate } from "../../middlewares/validate.js";
import { loginSchema } from "../../validation/loginSchema.js";
import { registerSchema } from "../../validation/registerSchema.js";
import { changePasswordSchema } from "../../validation/changePasswordSchema.js";
import authenticate from "../../middlewares/authenticate.js";
import { rateLimit } from "../../middlewares/rateLimit.js";

const router = express.Router();

const limitRegister = rateLimit({
  windowMs: 60 * 60 * 1000,
  perKey: 3,
  totalLimit: 30,
});
const limitLogin = rateLimit({
  windowMs: 15 * 60 * 1000,
  perKey: 10,
  totalLimit: 300,
});
const limitAccount = rateLimit({
  windowMs: 15 * 60 * 1000,
  perKey: 30,
  totalLimit: 300,
  key: (req) => req.body.email,
});
const limitPasswordIp = rateLimit({
  windowMs: 15 * 60 * 1000,
  perKey: 30,
  totalLimit: 300,
});
const limitPasswordAccount = rateLimit({
  windowMs: 15 * 60 * 1000,
  perKey: 5,
  totalLimit: 300,
  key: (req) => req.user.id,
});

// Public routes
router.post("/register", limitRegister, validate(registerSchema), register);
router.post("/login", limitLogin, validate(loginSchema), limitAccount, login);
router.post("/logout", logout);

// Private routes
router.get("/me", authenticate, getMe);
router.patch(
  "/password",
  limitPasswordIp,
  authenticate,
  limitPasswordAccount,
  validate(changePasswordSchema),
  changePassword,
);

export default router;
