import { z } from "zod";

export const jwtSchema = z.object({
  id: z.number().int().positive(),
  company_id: z.number().int().positive(),
  role: z.enum(["admin", "employee"]),
  token_version: z.number().int().nonnegative(),
  iat: z.number().optional(),
  exp: z.number().int().positive(),
});
