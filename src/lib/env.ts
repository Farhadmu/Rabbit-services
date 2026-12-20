import { z } from "zod";

const nonEmpty = z.string().trim().min(1);

const baseSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  AUTH_SECRET: z.string().optional(),
  AUTH_TRUST_HOST: z.string().optional(),
  ADMIN_ALLOWED_EMAILS: z.string().optional(),
  ADMIN_PASSWORD_HASH: z.string().optional(),
  GOOGLE_SHEETS_SPREADSHEET_ID: z.string().optional(),
  GOOGLE_SERVICE_ACCOUNT_EMAIL: z.string().optional(),
  GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY: z.string().optional(),
  TRACKING_SECRET_PEPPER: z.string().optional(),
  UPSTASH_REDIS_REST_URL: z.string().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().optional(),
  TURNSTILE_SECRET_KEY: z.string().optional(),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().optional(),
  NEXT_PUBLIC_SITE_URL: z.string().optional(),
});

const productionSchema = baseSchema.extend({
  AUTH_SECRET: nonEmpty,
  ADMIN_ALLOWED_EMAILS: nonEmpty,
  ADMIN_PASSWORD_HASH: nonEmpty,
  GOOGLE_SHEETS_SPREADSHEET_ID: nonEmpty,
  GOOGLE_SERVICE_ACCOUNT_EMAIL: nonEmpty,
  GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY: nonEmpty,
  TRACKING_SECRET_PEPPER: nonEmpty,
});

export type AppEnv = z.infer<typeof baseSchema>;

export function getServerEnv(): AppEnv {
  const isProd = process.env.NODE_ENV === "production";
  const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

  const schema = isProd && !isBuildPhase ? productionSchema : baseSchema;
  const parsed = schema.safeParse(process.env);

  if (!parsed.success) {
    const missing = Object.keys(parsed.error.flatten().fieldErrors).join(", ");
    throw new Error(`Invalid or missing required environment variables: ${missing}`);
  }

  return parsed.data;
}
