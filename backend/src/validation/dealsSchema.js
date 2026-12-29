import { z } from "zod";

export const dealStages = [
  "new_lead",
  "contacted",
  "proposal_sent",
  "negotiation",
  "won",
  "lost",
];

export const dealIdSchema = z.coerce.number().int().positive();

const dealSchema = z.object({
  title: z.string().trim().min(2).max(150),

  description: z.string().trim().max(5000).nullable().optional(),

  customer_id: z.number().int().positive(),

  assigned_to: z.number().int().positive().optional(),

  value: z.number().min(0).max(9999999999.99).multipleOf(0.01),

  expected_close_date: z.iso.date().nullable().optional(),
});

export const createDealSchema = dealSchema;

export const updateDealSchema = dealSchema;

export const updateDealStageSchema = z.object({
  stage: z.enum(dealStages),
});
