import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .email("Invalid email address"),

  password: z
    .string({ required_error: "Password is required" })
    .min(8, "Password must be at least 8 characters")
    .max(100),
});

export const registerSchema = z.object({
  company: z.object({
    name: z.string().trim().min(2).max(150),
    email: z.string().trim().toLowerCase().email().max(150),
    phone: z.string().trim().max(30).optional(),
    address: z.string().trim().optional(),
    city: z.string().trim().max(100).optional(),
  }),

  admin: z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().toLowerCase().email().max(150),
    password: z
      .string()
      .min(8)
      .max(72)
      .refine(
        (password) => Buffer.byteLength(password, "utf8") <= 72,
        "Password is too long",
      ),
    phone: z.string().trim().max(30).optional(),
  }),
});
