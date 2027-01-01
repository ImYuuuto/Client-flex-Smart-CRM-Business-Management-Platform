import { registerSchema } from "../../auth/schemas/authSchema";

export const companySettingsSchema = registerSchema.shape.company.strict();
