import { z } from "zod";
import { localToUtc, toLocalDateTime } from "../utils/activityDates.js";

const activityDateSchema = z.string().transform((value, ctx) => {
  const utc = localToUtc(value);
  if (!utc) {
    ctx.addIssue({ code: "custom", message: "Enter a valid activity date and time" });
    return z.NEVER;
  }
  if (Date.parse(utc) > Date.now()) {
    ctx.addIssue({ code: "custom", message: "Activity date cannot be in the future" });
    return z.NEVER;
  }
  return utc;
});

const activitySchema = z.object({
  title: z.string().trim().min(2, "Enter at least 2 characters").max(150),
  description: z.string().trim().min(1, "Description is required").max(5000),
  type: z.enum(["call", "email", "meeting", "other"]),
  activity_date: activityDateSchema,
});

const createActivitySchema = activitySchema.extend({
  customer_id: z.number().int().positive("Select a customer"),
});

export const validateActivityForm = (form, existingActivity = null) => {
  const fields = {
    title: form.title, description: form.description,
    type: form.type, activity_date: form.activity_date,
  };
  const result = existingActivity
    ? activitySchema.safeParse(fields)
    : createActivitySchema.safeParse({ ...fields, customer_id: Number(form.customer_id) });

  if (result.success) {
    // Preserve the instant of an unchanged edit even during a repeated DST hour.
    if (existingActivity && form.activity_date === toLocalDateTime(existingActivity.activity_date)) {
      result.data.activity_date = existingActivity.activity_date;
    }
    return result;
  }
  const errors = {};
  for (const issue of result.error.issues) errors[issue.path[0]] ??= issue.message;
  return { success: false, errors };
};
