import { z } from "zod";

export const createCustomerSchema = z.object({
  first_name: z.string().trim().min(2).max(100),

  last_name: z.string().trim().min(2).max(100),

  email: z.email().max(150).nullable().optional(),

  phone: z.string().trim().max(30).nullable().optional(),

  company: z.string().trim().max(150).nullable().optional(),

  city: z.string().trim().max(100).nullable().optional(),

  address: z.string().trim().max(1000).nullable().optional(),

  assigned_to: z.number().int().positive().nullable().optional(),

  status: z.enum(["lead", "prospect", "customer", "inactive"]).default("lead"),
});

export const updateCustomerSchema = createCustomerSchema;

export const customerIdSchema = z.coerce.number().int().positive();
