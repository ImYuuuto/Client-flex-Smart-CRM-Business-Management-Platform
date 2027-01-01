import { z } from "zod";
import { loginSchema } from "./loginSchema.js";

export const changePasswordSchema = z
  .object({
    currentPassword: loginSchema.shape.password,
    newPassword: loginSchema.shape.password,
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    path: ["newPassword"],
    message: "New password must be different from the current password",
  });
