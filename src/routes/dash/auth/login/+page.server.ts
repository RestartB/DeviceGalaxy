import { error, redirect } from '@sveltejs/kit';

import { superValidate, message, setError, fail } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { logInSchema } from '#lib/schema/logIn.ts';

import { auth } from '#lib/server/auth.ts';
import { verifyTurnstile } from '#lib/index.ts';

import { PUBLIC_TURNSTILE_ENABLED } from '$app/env/public';

export const load = async () => {
  const logInForm = await superValidate(zod4(logInSchema));
  return { logInForm };
};

export const actions = {
  logIn: async ({ request }) => {
    const form = await superValidate(request, zod4(logInSchema));

    if (!form.valid) {
      return fail(400, { form });
    }

    if (PUBLIC_TURNSTILE_ENABLED.toLowerCase() === 'true') {
      if (form.data['cf-turnstile-response']) {
        // Verify Turnstile token
        const isValid = await verifyTurnstile(
          form.data['cf-turnstile-response'],
          request.headers.get('cf-connecting-ip') || ''
        );
        if (!isValid) {
          return error(400, 'Invalid Turnstile token. Please try again.');
        }
      } else {
        return error(400, 'Turnstile token is required.');
      }
    }

    // Log in
    const response = await auth.api.signInEmail({
      headers: request.headers,
      body: {
        email: form.data.email,
        password: form.data.password
      },
      asResponse: true
    });
    const json = await response.json();

    if (!response.ok) {
      console.error('Error logging in:', json);
      if (json.code === 'INVALID_EMAIL_OR_PASSWORD') {
        return setError(form, 'password', 'incorrect email or password.');
      } else if (json.code === 'BANNED_USER') {
        return error(
          403,
          'this account has been banned. You are not allowed to log into this account.'
        );
      } else {
        return error(response.status, 'unexpected error.');
      }
    } else {
      if (json.twoFactorRedirect) {
        return redirect(302, '/dash/auth/verify-2fa');
      }

      return message(form, 'User logged in successfully');
    }
  }
};
