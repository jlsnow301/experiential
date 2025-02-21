import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

/**
 * Alerts you at build time when you're missing env variables.
 * @see https://env.t3.gg/docs/nextjs
 */
export const env = createEnv({
  server: {
    AWS_ACCESS_KEY_ID: z.string().min(1),
    AWS_SECRET_ACCESS_KEY: z.string().min(1),
    AWS_REGION: z.string().min(1),
    KNOWLEDGE_BASE_ID: z.string().min(1),
    DATABASE_URL: z.string().min(1),
  },

  //   client: {},

  runtimeEnv: {
    AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
    AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
    AWS_REGION: process.env.AWS_REGION,
    KNOWLEDGE_BASE_ID: process.env.KNOWLEDGE_BASE_ID,
    DATABASE_URL: process.env.DATABASE_URL,
  },

  //   emptyStringAsUndefined: true,
});
