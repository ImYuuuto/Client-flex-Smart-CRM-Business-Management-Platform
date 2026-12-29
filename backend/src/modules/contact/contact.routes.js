import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { rateLimit } from "../../middlewares/rateLimit.js";
import { contactSchema } from "../../validation/contactSchema.js";
import { submitContact } from "./contact.controller.js";

const router = Router();
const limitContact = rateLimit({ windowMs: 15 * 60 * 1000, perKey: 5, totalLimit: 20 });

router.post("/", limitContact, validate(contactSchema), submitContact);

export default router;
