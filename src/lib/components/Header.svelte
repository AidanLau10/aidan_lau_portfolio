<script lang="ts">
  import { page } from '$app/stores';
  import { browser } from '$app/environment';

  const navItems = [
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' }
  ];

  let menuOpen = false;

  $: pathname = $page.url.pathname;
  $: if (browser) {
    document.body.classList.toggle('overflow-hidden', menuOpen);
  }

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }
</script>

<header class="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-ink/82 backdrop-blur-xl">
  <nav class="mx-auto flex h-16 w-full max-w-[812px] items-center justify-between px-5 sm:h-20 sm:px-6">
    <a
      href="/"
      class="text-[17px] font-bold tracking-[-0.01em] text-paper transition hover:text-white"
      aria-label="Aidan Lau home"
      on:click={() => (menuOpen = false)}
    >
      Aidan Lau
    </a>

    <div class="hidden items-center gap-8 sm:flex">
      {#each navItems as item}
        <a
          href={item.href}
          class:active={isActive(item.href)}
          class="nav-link text-[17px] font-semibold text-soft transition duration-200 hover:text-paper"
          aria-current={isActive(item.href) ? 'page' : undefined}
        >
          {item.label}
        </a>
      {/each}
    </div>

    <button
      type="button"
      class="group grid h-10 w-10 place-items-center rounded-md border border-rule/80 text-paper transition hover:border-accent hover:bg-white/[0.04] sm:hidden"
      aria-label="Toggle navigation menu"
      aria-expanded={menuOpen}
      on:click={() => (menuOpen = !menuOpen)}
    >
      <span class="relative h-4 w-5">
        <span
          class="absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition duration-200 {menuOpen
            ? 'translate-y-[7px] rotate-45'
            : ''}"
        ></span>
        <span
          class="absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition duration-200 {menuOpen
            ? 'opacity-0'
            : ''}"
        ></span>
        <span
          class="absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-current transition duration-200 {menuOpen
            ? '-translate-y-[7px] -rotate-45'
            : ''}"
        ></span>
      </span>
    </button>
  </nav>

  {#if menuOpen}
    <div class="border-y border-rule bg-ink px-5 py-4 shadow-image sm:hidden">
      <div class="mx-auto flex max-w-[812px] flex-col gap-1">
        {#each navItems as item}
          <a
            href={item.href}
            class:active={isActive(item.href)}
            class="mobile-link rounded-md px-2 py-3 text-lg font-semibold text-paper transition hover:bg-white/[0.04]"
            aria-current={isActive(item.href) ? 'page' : undefined}
            on:click={() => (menuOpen = false)}
          >
            {item.label}
          </a>
        {/each}
      </div>
    </div>
  {/if}
</header>

<style>
  .nav-link {
    position: relative;
    padding-bottom: 0.35rem;
  }

  .nav-link::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    height: 3px;
    border-radius: 999px;
    background: #67b7ff;
    content: '';
    opacity: 0;
    transform: scaleX(0.45);
    transition:
      opacity 180ms ease,
      transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  .nav-link:hover::after,
  .nav-link.active::after {
    opacity: 1;
    transform: scaleX(1);
  }

  .nav-link.active,
  .mobile-link.active {
    color: #edf6ff;
  }

  .mobile-link.active {
    background: rgb(103 183 255 / 0.1);
  }
</style>
