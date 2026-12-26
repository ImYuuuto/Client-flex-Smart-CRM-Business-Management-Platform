import { z } from "zod";

const employeeFields = {
    name: z.string().trim().min(2).max(100),
    email: z.email().trim().toLowerCase().max(150),
    phone: z.string().trim().max(30).nullable().optional(),
};

export const createEmployeeSchema = z.object({
    ...employeeFields,
    password: z.string().min(8).max(72),
});

export const updateEmployeeSchema = z.object({
    ...employeeFields,
});

export const updateEmployeeStatusSchema = z.object({
    is_active: z.boolean(),
});

export const resetEmployeePasswordSchema = z.object({
    password: z.string().min(8).max(72),
});

export const employeeIdSchema = z.coerce.number().int().positive();