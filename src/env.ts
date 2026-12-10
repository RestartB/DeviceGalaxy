import { defineEnvVars } from '@sveltejs/kit/env';

// @migration-task Review dynamic environment variables. They accept missing values (`undefined`), add stricter validation where a value is required.
export const variables = defineEnvVars({
  PUBLIC_BASE_DOMAIN: { public: true, schema: (input) => input },
  DATA_PATH: { schema: (input) => input },
  TAG_LIMIT: { schema: (input) => input },
  IPINFO_TOKEN: { schema: (input) => input },
  DEVICE_LIMIT: { schema: (input) => input },
  PUBLIC_TURNSTILE_ENABLED: { public: true, schema: (input) => input },
  PUBLIC_TURNSTILE_SITE_KEY: { public: true, schema: (input) => input },
  BETTER_AUTH_URL: { schema: (input) => input },
  TURNSTILE_SECRET_KEY: { schema: (input) => input },
  BETTER_AUTH_SECRET: { schema: (input) => input },
  ADDRESS_HEADER: { schema: (input) => input },
  SMTP2GO_API_KEY: { schema: (input) => input },
  SMTP2GO_TEMPLATE_ID: { schema: (input) => input },
  DATABASE_PATH: { schema: (input) => input }
});
