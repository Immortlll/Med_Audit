import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  /**
   * Specify your server-side environment variables schema here. This way you can ensure the app
   * isn't built with invalid env vars.
   */
  server: {
    DATABASE_URL: z.string().url(),
    DATABASE_ENABLED: z
      .enum(["true", "false"])
      .default("false")
      .transform((value) => value === "true"),
    DEEPSEEK_API_KEY: z.string().optional(),
    DEEPSEEK_MODEL: z.string().default("deepseek-v4-flash"),
    ENABLE_AGENT_REVIEW: z
      .enum(["true", "false"])
      .default("false")
      .transform((value) => value === "true"),
    AGENT_API_KEY: z.string().optional(),
    AGENT_BASE_URL: z
      .string()
      .default("https://api.openai-next.com")
      .transform((value) => {
        const markdownUrl = /\((https?:\/\/[^)]+)\)/i.exec(value)?.[1];
        return (markdownUrl ?? value).trim().replace(/\/+$/, "");
      })
      .pipe(z.string().url()),
    AGENT_MODEL: z.string().default("gpt-5-mini"),
    AGENT_TIMEOUT_MS: z.coerce.number().int().positive().default(12000),
    AGENT_MAX_ITEMS: z.coerce.number().int().positive().max(50).default(20),
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
  },

  /**
   * Specify your client-side environment variables schema here. This way you can ensure the app
   * isn't built with invalid env vars. To expose them to the client, prefix them with
   * `NEXT_PUBLIC_`.
   */
  client: {
    // NEXT_PUBLIC_CLIENTVAR: z.string(),
  },

  /**
   * You can't destruct `process.env` as a regular object in the Next.js edge runtimes (e.g.
   * middlewares) or client-side so we need to destruct manually.
   */
  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    DATABASE_ENABLED: process.env.DATABASE_ENABLED,
    DEEPSEEK_API_KEY: process.env.DEEPSEEK_API_KEY,
    DEEPSEEK_MODEL: process.env.DEEPSEEK_MODEL,
    ENABLE_AGENT_REVIEW: process.env.ENABLE_AGENT_REVIEW,
    AGENT_API_KEY: process.env.AGENT_API_KEY,
    AGENT_BASE_URL: process.env.AGENT_BASE_URL,
    AGENT_MODEL: process.env.AGENT_MODEL,
    AGENT_TIMEOUT_MS: process.env.AGENT_TIMEOUT_MS,
    AGENT_MAX_ITEMS: process.env.AGENT_MAX_ITEMS,
    NODE_ENV: process.env.NODE_ENV,
  },
  /**
   * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially
   * useful for Docker builds.
   */
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  /**
   * Makes it so that empty strings are treated as undefined. `SOME_VAR: z.string()` and
   * `SOME_VAR=''` will throw an error.
   */
  emptyStringAsUndefined: true,
});
