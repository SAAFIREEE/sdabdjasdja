import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  DISCORD_TOKEN: z.string().min(10),
  DISCORD_CLIENT_ID: z.string().min(10),
  DISCORD_GUILD_ID: z.string().min(10).optional(),
  OPENAI_API_KEY: z.string().optional(),
  STABILITY_API_KEY: z.string().optional()
});

export const env = schema.parse(process.env);