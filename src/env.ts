import { z } from 'zod';
import 'dotenv/config.js';

const envSchma = z.object({
  PORT: z.string(),
  NO_OF_CHECKBOXES: z.string(),

  REDIS_HOST: z.string(),
  REDIS_PORT: z.string()
});

const parsedEnv = (env: NodeJS.ProcessEnv) => {
  const { success, data, error } = envSchma.safeParse(env);

  if (!success) {
    console.log(error);
    process.exit(1);
  }

  return data;
};

export const env = parsedEnv(process.env);