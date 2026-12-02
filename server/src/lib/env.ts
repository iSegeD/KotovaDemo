import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().int().min(1).max(65535).default(3000),

  DATABASE_URL: z.string().min(1),

  DEMO_RESET_ENABLED: z
    .enum(["true", "false"])
    .default("false")
    .transform((value) => value === "true"),
});

export type Env = z.infer<typeof envSchema>;

export const loadEnv = () => {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    console.error("Environment validation failed");

    const flattenedError = z.flattenError(parsed.error);

    console.error(flattenedError.fieldErrors);

    throw new Error("Invalid environment variables");
  }

  return parsed.data;
};

let cachedEnv: Env | null = null;

export const getEnv = () => {
  if (!cachedEnv) {
    cachedEnv = loadEnv();
  }

  return cachedEnv;
};
