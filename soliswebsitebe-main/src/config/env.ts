import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('4000'),
  // MySQL / MariaDB connection (Hostinger: hPanel → Databases → MySQL Databases)
  DB_HOST: z.string().default('localhost'),
  DB_PORT: z.string().default('3306'),
  DB_USER: z.string(),
  DB_PASSWORD: z.string().default(''),
  DB_NAME: z.string(),
  // Optional: connect through a local socket file instead of host/port (local MySQL)
  DB_SOCKET: z.string().optional(),
  JWT_SECRET: z.string().min(16),
  TOKEN_TTL: z.string().default('15m'),
  REFRESH_TOKEN_TTL: z.string().default('7d'),
  ALLOWED_ORIGINS: z.string().optional(),
  // Shared secret between the website and this backend (same value on both).
  // Lets the website pass on each visitor's IP so rate limits apply per visitor.
  PROXY_SECRET: z.string().min(32).optional(),
  // Folder on this server where uploaded files are saved (served at /uploads)
  UPLOAD_DIR: z.string().default('uploads'),
  FILE_SIZE: z.string().default('20'),
});

type Env = z.infer<typeof envSchema>;

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:', parsed.error.flatten().fieldErrors);
  throw new Error('Invalid environment variables');
}

export const env: Env & { port: number } = {
  ...parsed.data,
  port: Number(parsed.data.PORT),
};
