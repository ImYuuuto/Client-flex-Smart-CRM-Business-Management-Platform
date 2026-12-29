import { z } from "zod";

export const dealFormSchema = z.object({
  title: z.string().trim().min(2).max(150),

  description: z.string().trim().max(5000).nullable(),

  customer_id: z.number().int().positive("Select a customer"),

  assigned_to: z.number().int().positive("Select an assignee").optional(),

  value: z
    .number()
    .min(0, "Value cannot be negative")
    .max(9999999999.99)
    .multipleOf(0.01, "Maximum two decimal places"),

  expected_close_date: z.iso.date().nullable(),
});

export const validateDealForm = (form, isAdmin) => {
  const payload = {
    title: form.title,
    description: form.description.trim() || null,
    customer_id: Number(form.customer_id),
    value: form.value === "" ? NaN : Number(form.value),
    expected_close_date: form.expected_close_date || null,

    ...(isAdmin && {
      assigned_to: Number(form.assigned_to),
    }),
  };

  const result = dealFormSchema.safeParse(payload);

  if (result.success) {
    return {
      success: true,
      data: result.data,
    };
  }

  const errors = {};

  result.error.issues.forEach((issue) => {
    const field = issue.path[0];

    if (!errors[field]) {
      errors[field] = issue.message;
    }
  });

  return {
    success: false,
    errors,
  };
};
