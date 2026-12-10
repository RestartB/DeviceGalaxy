import { defineEnvVars } from '@sveltejs/kit/env';
import { z } from 'zod';

const requiredString = z.string().trim().min(1);
const optionalString = z.string().default('');
const limit = z
  .string()
  .regex(/^\d+$/)
  .refine((value) => Number.isSafeInteger(Number(value)));

export const variables = defineEnvVars({
  PUBLIC_BASE_DOMAIN: {
    public: true,
    schema: z.preprocess(
      (input) => (typeof input === 'string' ? input.trim() || undefined : input),
      requiredString.default('devicegalaxy.me')
    )
  },
  DATA_PATH: { schema: requiredString },
  DATABASE_PATH: { schema: requiredString },
  TAG_LIMIT: { schema: limit.default('200') },
  DEVICE_LIMIT: { schema: limit.default('500') },
  IPINFO_TOKEN: { schema: optionalString },
  PUBLIC_TURNSTILE_ENABLED: {
    public: true,
    schema: z.preprocess(
      (input) => (typeof input === 'string' ? input.trim().toLowerCase() || 'false' : input),
      z.enum(['true', 'false']).default('false')
    )
  },
  PUBLIC_TURNSTILE_SITE_KEY: { public: true, schema: optionalString },
  TURNSTILE_SECRET_KEY: { schema: optionalString },
  BETTER_AUTH_URL: { schema: z.url({ protocol: /^https?$/ }) },
  BETTER_AUTH_SECRET: { schema: requiredString },
  ADDRESS_HEADER: { schema: optionalString },
  SMTP2GO_API_KEY: { schema: requiredString },
  SMTP2GO_TEMPLATE_ID: { schema: requiredString }
});
