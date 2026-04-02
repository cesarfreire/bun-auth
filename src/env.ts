import {z} from "zod"

export const envSchema = z.object({
    BETTER_AUTH_SECRET: z.string().min(16),
    BETTER_AUTH_URL: z.url(),
    DATABASE_URL: z.url().startsWith("postgresql://")
})

export const env = envSchema.parse(process.env)