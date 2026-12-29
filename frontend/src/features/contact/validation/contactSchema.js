import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100, "Maximum 100 characters"),
  email: z.string().trim().max(254, "Maximum 254 characters").email("Enter a valid email address"),
  company: z.string().trim().max(150, "Maximum 150 characters").optional(),
  message: z.string().trim().min(1, "Message is required").max(5000, "Maximum 5000 characters"),
});

export const validateContactForm = (form) => {
  const result = contactSchema.safeParse(form);
  if (result.success) return result;

  const errors = {};
  for (const issue of result.error.issues) {
    errors[issue.path[0]] ??= issue.message;
  }
  return { success: false, errors };
};
