import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string({ error: "Title is required" })
    .trim()
    .min(2, "Title must contain at least 2 characters")
    .max(150, "Title cannot exceed 150 characters"),

  description: z
    .string()
    .trim()
    .max(5000)
    .nullable()
    .optional(),

  assigned_to: z
    .number({ error: "Assigned employee is required" })
    .int()
    .positive(),

  customer_id: z
    .number()
    .int()
    .positive()
    .nullable()
    .optional(),

  priority: z
    .enum(["low", "medium", "high"])
    .default("medium"),

  due_date: z
    .iso.date({ error: "Invalid due date" })
    .nullable()
    .optional(),
});

export const updateTaskSchema = createTaskSchema;

export const updateTaskStatusSchema = z.object({
  status: z.enum(["pending", "completed"]),
});

export const taskIdSchema = z.coerce
  .number()
  .int()
  .positive();