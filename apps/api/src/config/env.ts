import dotenv from "dotenv";
import { z } from "zod";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = dirname(fileURLToPath(import.meta.url));
const rootEnvPath = resolve(currentDir, "../../../../.env");

dotenv.config({ path: rootEnvPath });

const envSchema = z.object({
  PORT: z.coerce.number().default(4000),
  OPENROUTER_API_KEY: z.string().min(1),
  OPENROUTER_BASE_URL: z.string().url().default("https://openrouter.ai/api/v1"),
  OPENROUTER_MODEL: z.string().default("mistralai/mistral-7b-instruct:free")
});

export const env = envSchema.parse(process.env);
