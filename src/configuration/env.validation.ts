import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),

  TASK_DEFAULT_STATUS: z
    .enum(['todo', 'done'])
    .default('todo'),

  PORT: z.coerce.number().int().positive().default(3000),

  DATABASE_URL: z.string().min(1),

  DB_HOST: z.string().min(1),

  DB_PORT: z.coerce.number().int().positive().default(3306),

  DB_USERNAME: z.string().min(1),

  DB_PASSWORD: z.string(),

  DB_DATABASE: z.string().min(1),

  CBT_CACHE_GRACE_MINUTES: z.coerce.number().int().min(0).default(5),

  CBT_SUBMIT_GRACE_MINUTES: z.coerce.number().int().min(0).default(2),

  CBT_ANSWER_GRACE_SECONDS: z.coerce.number().int().min(0).default(30),

  // Where question images are saved, and the public base URL they are served from.
  QUESTION_UPLOAD_DIR: z.string().default('uploads/questions'),

  APP_URL: z.string().default(''),
  SUPER_ADMIN_EMAIL: z.string().trim().pipe(z.email()),
  DB_URL:z.url().refine((value)=>
    ['postgresql', 'postgresql:'].includes(new URL(value).protocol),
    {
      message:"DB_URL must be a valid PostgresSQL URL",
    }
  )
});

export function validateEnv(env: Record<string, unknown>){
  const result = envSchema.safeParse(env)

  if(!result.success){
    const messages = result.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join(', ')

    throw new Error(`Invalid environment variables:\n${messages}`);
  }
  return {...env, ...result.data}
}