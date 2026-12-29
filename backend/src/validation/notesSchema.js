import { z } from "zod";

export const noteIdSchema = z.string().regex(/^\d+$/).transform(Number).pipe(
  z.number().int().positive(),
);

const fields = {
  title: z.string().trim().min(2).max(150),
  content: z.string().trim().min(1).max(5000),
};

export const createNoteSchema = z.strictObject({
  ...fields,
  customer_id: z.number().int().positive(),
});

export const updateNoteSchema = z.strictObject(fields);
