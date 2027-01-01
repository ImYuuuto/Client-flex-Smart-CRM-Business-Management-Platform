import { registerSchema } from "./registerSchema.js";

// Only the editable company fields are accepted.
export const companySettingsSchema = registerSchema.shape.company.strict();
