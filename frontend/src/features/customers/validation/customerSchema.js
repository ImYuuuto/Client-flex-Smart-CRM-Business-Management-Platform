import { z } from "zod";

export const customerFormSchema = z.object({
  first_name: z.string().trim().min(2, "Enter at least 2 characters").max(100),
  last_name: z.string().trim().min(2, "Enter at least 2 characters").max(100),
  email: z.email({ error: "Enter a valid email address" }).max(150).nullable(),
  phone: z.string().trim().max(30).nullable(),
  company: z.string().trim().max(150).nullable(),
  city: z.string().trim().max(100).nullable(),
  address: z.string().trim().max(1000).nullable(),
  status: z.enum(["lead", "prospect", "customer", "inactive"]),
  assigned_to: z.number().int().positive().nullable().optional(),
});

export const validateCustomerForm = (form, isAdmin) => {
  const result = customerFormSchema.safeParse({
    first_name: form.first_name,
    last_name: form.last_name,
    email: form.email.trim() || null,
    phone: form.phone.trim() || null,
    company: form.company.trim() || null,
    city: form.city.trim() || null,
    address: form.address.trim() || null,
    status: form.status,
    ...(isAdmin && {
      assigned_to: form.assigned_to ? Number(form.assigned_to) : null,
    }),
  });

  if (result.success) return result;

  const errors = {};
  for (const issue of result.error.issues) {
    errors[issue.path[0]] ??= issue.message;
  }
  return { success: false, errors };
};
