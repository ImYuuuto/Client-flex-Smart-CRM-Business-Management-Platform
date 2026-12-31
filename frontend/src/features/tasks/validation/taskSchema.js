import { z } from "zod";

export const taskFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Enter at least 2 characters")
    .max(150, "Maximum 150 characters"),
  description: z.string().trim().max(5000).nullable(),
  assigned_to: z.number().int().positive("Select a team member"),
  customer_id: z.number().int().positive().nullable(),
  priority: z.enum(["low", "medium", "high"]),
  due_date: z.iso.date({ error: "Invalid due date" }).nullable(),
});

export const validateTaskForm = (form) => {
  const result = taskFormSchema.safeParse({
    title: form.title,
    description: form.description.trim() || null,
    assigned_to: Number(form.assigned_to),
    customer_id: form.customer_id ? Number(form.customer_id) : null,
    priority: form.priority,
    due_date: form.due_date || null,
  });

  if (result.success) return result;

  const errors = {};
  for (const issue of result.error.issues) {
    errors[issue.path[0]] ??= issue.message;
  }
  return { success: false, errors };
};
