import express from "express";
import { login, register } from "./auth.controller.js";
import { validate } from "../../middlewares/validate.js";
import { loginSchema } from "../../validation/loginSchema.js";
import { registerSchema } from "../../validation/registerSchema.js";

const router = express.Router();

// Public routes
router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

export default router;
