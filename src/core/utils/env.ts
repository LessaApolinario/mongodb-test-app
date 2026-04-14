import "dotenv/config"
import { z } from "zod"

export const envSchema = z.object({
  PORT: z.string().default("3000"),
  MONGO_DATABASE: z.string().default("mongodb-test-app"),
})

const _env = envSchema.safeParse(process.env)

if (!_env.success) {
  throw new Error("Invalid environment variables")
}

export const env = _env.data
