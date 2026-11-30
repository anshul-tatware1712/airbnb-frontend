import "server-only";
import { z } from "zod";

const serverEnvSchema = z.object({
  GATEWAY_URL: z.url().default("http://localhost:5001"),
});

export const serverEnv = serverEnvSchema.parse({
  GATEWAY_URL: process.env.GATEWAY_URL,
});
