import { z } from 'zod';

const environmentSchema = z.object({
  DATABASE_URL: z.string().url(),
  ACCESS_TOKEN_SECRET: z.string().min(32),
  PORT: z.coerce.number().int().positive().default(4000),
  CORS_ORIGIN: z.string().default('*'),
  ACCESS_TOKEN_TTL_SECONDS: z.coerce.number().int().positive().default(900),
  REFRESH_TOKEN_TTL_DAYS: z.coerce.number().int().positive().default(30),
});

export type AppConfig = {
  accessTokenSecret: string;
  accessTokenTtlSeconds: number;
  refreshTokenTtlDays: number;
};

export type Environment = AppConfig & {
  databaseUrl: string;
  port: number;
  corsOrigin: string;
};

export function loadEnvironment(source: NodeJS.ProcessEnv = process.env): Environment {
  const environment = environmentSchema.parse(source);
  return {
    databaseUrl: environment.DATABASE_URL,
    accessTokenSecret: environment.ACCESS_TOKEN_SECRET,
    port: environment.PORT,
    corsOrigin: environment.CORS_ORIGIN,
    accessTokenTtlSeconds: environment.ACCESS_TOKEN_TTL_SECONDS,
    refreshTokenTtlDays: environment.REFRESH_TOKEN_TTL_DAYS,
  };
}
