import { z } from "zod";

export const registerSchema = z.object({
  acknowledgedEducationalUse: z.literal(true, { error: "Please acknowledge the educational use notice." }),
  company: z.object({
    name: z
      .string({ error: "Company name is required" })
      .trim()
      .min(2, "Company name must be at least 2 characters")
      .max(150),

    email: z
      .string({ error: "Company email is required" })
      .trim()
      .toLowerCase()
      .email("Invalid company email")
      .max(150),

    phone: z.string().trim().max(30).optional(),

    address: z.string().trim().max(500).optional(),

    city: z.string().trim().max(100).optional(),
  }),

  admin: z.object({
    name: z
      .string({ error: "Name is required" })
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(100),

    email: z
      .string({ error: "Email is required" })
      .trim()
      .toLowerCase()
      .email("Invalid email address")
      .max(150),

    password: z
      .string({ error: "Password is required" })
      .min(8, "Password must be at least 8 characters")
      .max(72)
      .refine(
        (password) => Buffer.byteLength(password, "utf8") <= 72,
        "Password is too long"
      ),

    phone: z.string().trim().max(30).optional(),
  }),
});