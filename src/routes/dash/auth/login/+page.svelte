<script lang="ts">
  import { Turnstile } from 'svelte-turnstile';

  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';

  import { superForm } from 'sveltekit-superforms';
  import { zod4Client } from 'sveltekit-superforms/adapters';
  import { logInSchema } from '#lib/schema/logIn.ts';

  import { LogIn } from '@lucide/svelte';
  import { toast } from 'svelte-sonner';

  import { PUBLIC_TURNSTILE_ENABLED, PUBLIC_TURNSTILE_SITE_KEY } from '$app/env/public';

  const { data } = $props();
  let reset = $state<() => void>();

  const { form, errors, allErrors, message, submitting, enhance } = superForm(data.logInForm, {
    validators: zod4Client(logInSchema),
    customValidity: false,
    validationMethod: 'auto',

    onError: ({ result }) => {
      console.error('Form submission error:', result);
      if (result.error?.message) {
        toast.error('Failed to log in: ' + result.error.message);
      } else {
        toast.error('Failed to log in. Please try again.');
      }
    },

    onUpdated() {
      // When the form is updated, we reset the turnstile
      reset?.();
    }
  });

  $effect(() => {
    if ($message === 'User logged in successfully') {
      toast.success('Logged in! Redirecting...');

      setTimeout(() => {
        goto(resolve('dash'));
      }, 2000);
    } else if ($message) {
      toast.error($message);
    }
  });
</script>

<svelte:head>
  <title>DeviceGalaxy - Login</title>
</svelte:head>

<div class="absolute inset-0 m-4 mt-16 flex items-center justify-center text-center">
  <div
    class="fixed top-0 left-0 -z-10 h-full w-full bg-cover bg-center bg-no-repeat after:pointer-events-none after:absolute after:top-0 after:left-0 after:h-full after:w-full after:backdrop-blur-lg after:backdrop-brightness-120 after:content-['']"
    style="background-image: url('https://images.unsplash.com/photo-1465101162946-4377e57745c3?ixlib=rb-4.1.0&q=85&fm=jpg&crop=entropy&cs=srgb&dl=jeremy-thomas-4dpAqfTbvKA-unsplash.jpg&w=1920')"
  ></div>
  <form
    class="flex h-fit w-full max-w-lg flex-col items-center justify-center gap-4 rounded-xl border-4 border-zinc-700 bg-zinc-100 p-4 backdrop-blur-lg dark:bg-zinc-800/80"
    action="?/logIn"
    method="POST"
    use:enhance
  >
    <h1 class="flex items-center justify-center gap-2 text-2xl font-bold"><LogIn /> Sign in</h1>
    <p><strong>Welcome back!</strong> Please enter your credentials.</p>
    <div class="flex w-full flex-col gap-2">
      <label for="email" class="w-full text-start font-semibold">Email</label>
      <input
        class="w-full rounded-full border-2 border-zinc-500 bg-zinc-200 p-2 px-4 text-start dark:bg-zinc-700"
        name="email"
        id="email"
        type="email"
        bind:value={$form.email}
      />
      {#if $errors.email}<span class="text-red-600">{$errors.email}</span>{/if}
    </div>

    <div class="flex w-full flex-col gap-2">
      <div class="flex flex-col justify-between gap-2 xxxs:flex-row xxxs:items-center">
        <label for="password" class="w-fit text-start font-semibold">Password</label>
        <a
          href={resolve('dash/auth/password-reset')}
          class="w-fit shrink-0 text-nowrap text-blue-600 hover:underline dark:text-blue-400"
        >
          Forgot password?
        </a>
      </div>
      <input
        class="w-full rounded-full border-2 border-zinc-500 bg-zinc-200 p-2 px-4 text-start dark:bg-zinc-700"
        name="password"
        id="password"
        type="password"
        bind:value={$form.password}
      />
      {#if $errors.password}<span class="text-red-600">{$errors.password}</span>{/if}
    </div>

    {#if PUBLIC_TURNSTILE_ENABLED.toLowerCase() === 'true'}
      <Turnstile
        siteKey={PUBLIC_TURNSTILE_SITE_KEY}
        bind:reset
        on:callback={(event) => {
          // Required when using client side validation
          $form['cf-turnstile-response'] = event.detail.token;
        }}
      />
    {/if}

    {#if $errors['cf-turnstile-response']}<span class="text-red-600">
        {$errors['cf-turnstile-response']}
      </span>{/if}

    <a href={resolve('dash/auth/signup')} class="text-blue-600 hover:underline dark:text-blue-400">
      Don't have an account? Sign up
    </a>

    <p>
      By continuing, you agree to our

      <a href={resolve('policy/tos')} class="text-blue-600 hover:underline dark:text-blue-400">
        Terms of Service
      </a>

      and

      <a href={resolve('policy/privacy')} class="text-blue-600 hover:underline dark:text-blue-400">
        Privacy Policy
      </a>.
    </p>

    <button
      type="submit"
      class="flex w-fit cursor-pointer items-center justify-center gap-2 rounded-md border-2 border-zinc-500 bg-zinc-200 p-2 px-4 font-bold transition-all hover:bg-zinc-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-zinc-200 dark:bg-zinc-700 dark:hover:bg-zinc-600 disabled:dark:hover:bg-zinc-700"
      disabled={$allErrors.length > 0 || $submitting}
    >
      <LogIn />
      Log in
    </button>
    {#if $errors._errors && $errors._errors.length > 0}
      {#each $errors._errors as error}
        <div class="text-red-700">
          {error}
        </div>
      {/each}
    {/if}
  </form>
</div>
