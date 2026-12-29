import { z } from "zod";

export const activityIdSchema = z.string().regex(/^\d+$/).transform(Number).pipe(
  z.number().int().positive(),
);

// The API accepts UTC ISO timestamps at second precision (DATETIME has no zone).
const activityDateSchema = z.iso.datetime({ precision: 0 }).refine(
  (value) => value.slice(0, 4) >= "1000" && Date.parse(value) <= Date.now(),
  "Activity date must be a valid past or current datetime",
);

const fields = {
  title: z.string().trim().min(2).max(150),
  description: z.string().trim().min(1).max(5000),
  type: z.enum(["call", "email", "meeting", "other"]),
  activity_date: activityDateSchema,
};

export const createActivitySchema = z.strictObject({
  ...fields,
  customer_id: z.number().int().positive(),
});

export const updateActivitySchema = z.strictObject(fields);
