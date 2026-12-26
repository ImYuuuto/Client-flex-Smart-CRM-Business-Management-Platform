import { z } from "zod";

export const employeeSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(150),
  phone: z.string().trim().max(30),
});

export const createSchema = employeeSchema.extend({
  password: z
    .string()
    .min(8)
    .max(72)
    .refine(
      (password) => new TextEncoder().encode(password).length <= 72,
      "Password must not exceed 72 bytes",
    ),
});

export const passwordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Minimum 8 characters")
      .refine(
        (value) => new TextEncoder().encode(value).length <= 72,
        "Password must not exceed 72 bytes",
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
