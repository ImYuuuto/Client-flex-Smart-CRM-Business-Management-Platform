import { z } from "zod";

const noteSchema = z.object({
  title: z.string().trim().min(2, "Enter at least 2 characters").max(150),
  content: z.string().trim().min(1, "Content is required").max(5000),
});
const createNoteSchema = noteSchema.extend({
  customer_id: z.number().int().positive("Select a customer"),
});

export const validateNoteForm = (form, isEditing) => {
  const fields = { title: form.title, content: form.content };
  const result = isEditing
    ? noteSchema.safeParse(fields)
    : createNoteSchema.safeParse({ ...fields, customer_id: Number(form.customer_id) });

  if (result.success) return result;

  const errors = {};
  for (const issue of result.error.issues) {
    errors[issue.path[0]] ??= issue.message;
  }
  return { success: false, errors };
};
