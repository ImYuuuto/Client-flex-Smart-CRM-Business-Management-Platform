import dotenv from "dotenv";
import { z } from "zod";
import jwt from "jsonwebtoken";

dotenv.config({ quiet: true });

const schema = z
  .object({
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    PORT: z.coerce.number().int().min(1).max(65535).default(5001),
    DB_HOST: z.string().trim().min(1),
    DB_PORT: z.coerce.number().int().min(1).max(65535),
    DB_USER: z.string().trim().min(1),
    DB_PASSWORD: z.string().min(1),
    DB_NAME: z.string().trim().min(1),
    JWT_SECRET: z.string().min(1),
    JWT_EXPIRES_IN: z
      .string()
      .trim()
      .min(1)
      .default("1d")
      .refine((value) => {
        try {
          return (
            jwt.decode(jwt.sign({}, "validation-only", { expiresIn: value }))
              .exp > Math.floor(Date.now() / 1000)
          );
        } catch {
          return false;
        }
      }, "Invalid JWT expiration"),
    BCRYPT_SALT_ROUNDS: z.coerce.number().int().min(10).max(14),
    CLIENT_URL: z.url().refine((value) => {
      if (!URL.canParse(value)) return false;
      const url = new URL(value);
      return ["http:", "https:"].includes(url.protocol) && url.origin === value;
    }, "Expected an origin without a trailing slash"),
    RESEND_API_KEY: z.string().trim().optional(),
    CONTACT_FROM_EMAIL: z.string().trim().optional(),
    CONTACT_TO_EMAIL: z.email().optional().or(z.literal("")),
    DEMO_COMPANY_ID: z.coerce.number().int().positive().optional(),
    TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(5).default(0),
  })
  .superRefine((values, ctx) => {
    if (values.NODE_ENV !== "production") return;
    for (const key of [
      "RESEND_API_KEY",
      "CONTACT_FROM_EMAIL",
      "CONTACT_TO_EMAIL",
      "DEMO_COMPANY_ID",
    ]) {
      if (!values[key])
        ctx.addIssue({
          code: "custom",
          path: [key],
          message: "Required in production",
        });
    }
    if (Buffer.byteLength(values.JWT_SECRET) < 32) {
      ctx.addIssue({
        code: "custom",
        path: ["JWT_SECRET"],
        message: "Secret must be at least 32 bytes",
      });
    }
    if (!values.CLIENT_URL.startsWith("https://")) {
      ctx.addIssue({
        code: "custom",
        path: ["CLIENT_URL"],
        message: "HTTPS required in production",
      });
    }
  });

const result = schema.safeParse({
  ...process.env,
  PORT: process.env.PORT || undefined,
  DEMO_COMPANY_ID: process.env.DEMO_COMPANY_ID || undefined,
  TRUST_PROXY_HOPS: process.env.TRUST_PROXY_HOPS || undefined,
});

if (!result.success) {
  throw new Error(
    "Invalid environment configuration: " +
      [
        ...new Set(result.error.issues.map((issue) => issue.path.join("."))),
      ].join(", "),
  );
}

export default result.data;
