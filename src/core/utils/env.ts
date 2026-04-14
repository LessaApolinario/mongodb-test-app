import "dotenv/config"
import { z } from "zod"

export const envSchema = z.object({
  SERVER_PORT: z.string().default("3000"),
  MONGO_HOST_PORT: z.string().default("8200"),
  MONGO_URL: z.string(),
  MONGO_DATABASE: z.string(),
})

const _env = envSchema.safeParse(process.env)

if (!_env.success) {
  throw new Error("Invalid environment variables")
}

export const env = _env.data
