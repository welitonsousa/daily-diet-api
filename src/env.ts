import z from "zod"

export const env = z.object({
  PORT: z.coerce.number().default(3333),
  DATABASE_URL: z.string(),
  DATABASE_CLIENT: z.enum(['pg', 'sqlite3']),
  NODE_ENV: z.enum(['development', 'production']).default('development'),

}).parse(process.env)