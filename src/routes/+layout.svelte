<script lang="ts">
  import '../app.css';
  import { onNavigate } from '$app/navigation';
  import { page } from '$app/state';

  import { Toaster } from 'svelte-sonner';
  import Header from '#lib/components/Header.svelte';
  import Footer from '#lib/components/Footer.svelte';
  import Suspended from '#lib/components/Suspended.svelte';

  import { PUBLIC_BASE_DOMAIN } from '$app/env/public';

  let { data, children } = $props();

  const hostname = page.url.hostname;
  const baseDomain = PUBLIC_BASE_DOMAIN || 'devicegalaxy.me';
  const subdomain = hostname.replace(`.${baseDomain}`, '').replace(baseDomain, '');

  const hasSubdomain = $state(subdomain && subdomain !== hostname ? true : false);

  onNavigate((navigation) => {
    if (navigation.shallow && navigation.type === 'goto') return;
    if (!document.startViewTransition) return;

    if (!navigation.to || !navigation.from) return;
    if (navigation.to.url.href === navigation.from.url.href) return;

    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });
</script>

<svelte:head>
  {#if !page.url.pathname.startsWith('/share') && !hasSubdomain}
    {#if !page.url.pathname.startsWith('/policy')}
      <title>DeviceGalaxy</title>
    {/if}

    <meta name="theme-color" content="#6463FF" data-react-helmet="true" />

    <meta name="description" content="Manage and share your galaxy of devices." />

    <meta property="og:title" content="DeviceGalaxy" />
    <meta property="og:description" content="Manage and share your galaxy of devices." />
    <meta property="og:image" content="https://devicegalaxy.me/favicon.png" />
    <meta name="twitter:card" content="summary" />
  {/if}
</svelte:head>

<div class="font-lg h-screen max-h-screen w-full font-family dark:text-white">
  <Header user={data.user} />

  <div
    class="box-border min-h-screen flex-1 overflow-y-auto p-4 pt-16"
    class:p-4={(page.url.pathname.startsWith('/dash') || page.url.pathname.startsWith('/policy')) &&
      !page.url.pathname.startsWith('/dash/device/')}
    class:pt-12={(!page.url.pathname.startsWith('/dash') &&
      !page.url.pathname.startsWith('/policy')) ||
      page.url.pathname.startsWith('/dash/device/')}
    class:pt-16={(page.url.pathname.startsWith('/dash') ||
      page.url.pathname.startsWith('/policy')) &&
      !page.url.pathname.startsWith('/dash/device/')}
  >
    <Toaster position="top-center" richColors closeButton />

    {#if data.user}
      {#if data.user.suspended}
        <Suspended reason={data.user.suspendReason} />
      {/if}
    {/if}

    <div class="flex h-full w-full justify-center">
      {@render children()}
    </div>
  </div>

  <Footer />
</div>

<style>
  @keyframes fade-in {
    from {
      opacity: 0;
    }
  }

  @keyframes fade-out {
    to {
      opacity: 0;
    }
  }

  @keyframes slide-from-bottom {
    from {
      transform: translateY(30px);
    }
  }

  @keyframes slide-to-bottom {
    to {
      transform: translateY(30px);
    }
  }

  :root::view-transition-old(root) {
    animation:
      90ms cubic-bezier(0.4, 0, 1, 1) both fade-out,
      300ms cubic-bezier(0.4, 0, 0.2, 1) both slide-to-bottom;
  }

  :root::view-transition-new(root) {
    animation:
      210ms cubic-bezier(0, 0, 0.2, 1) 90ms both fade-in,
      300ms cubic-bezier(0.4, 0, 0.2, 1) both slide-from-bottom;
  }
</style>
