const dotenv = require('dotenv');
const { z } = require('zod');

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().default(5000),
  MONGODB_URI: z.string().min(1),
  CLIENT_URL: z.string().url().optional().default('http://localhost:3000'),
  GEMINI_API_KEY: z.string().optional().default(''),
  AI_PROVIDER: z.enum(['gemini']).default('gemini')
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(`Invalid environment configuration: ${parsed.error.message}`);
}

module.exports = parsed.data;
