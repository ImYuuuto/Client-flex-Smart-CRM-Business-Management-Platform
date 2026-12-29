import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import AppError from "../../utils/AppError.js";
import { contactSchema } from "../../validation/contactSchema.js";
import { submitContact } from "./contact.controller.js";

const router = Router();

const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_IP = 5;
const MAX_TOTAL = 100;
const attempts = new Map();
let windowEnd = Date.now() + WINDOW_MS;
let total = 0;

// A fixed-window limit for this public endpoint only.
// The shared cap also bounds memory and limits email abuse across IPs.
const limitContact = (req, res, next) => {
  const now = Date.now();

  if (now >= windowEnd) {
    attempts.clear();
    total = 0;
    windowEnd = now + WINDOW_MS;
  }

  const ip = req.ip;
  const count = attempts.get(ip) || 0;

  if (count >= MAX_PER_IP || total >= MAX_TOTAL) {
    res.set("Retry-After", String(Math.ceil((windowEnd - now) / 1000)));
    return next(new AppError("Too many contact requests. Please try again later.", 429));
  }

  attempts.set(ip, count + 1);
  total++;
  next();
};

router.post("/", limitContact, validate(contactSchema), submitContact);

export default router;
