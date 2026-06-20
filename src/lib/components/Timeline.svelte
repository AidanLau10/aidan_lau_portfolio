<script lang="ts">
  import type { Update } from '$lib/data';
  import { reveal } from '$lib/actions/reveal';

  export let items: Update[] = [];
  export let mode: 'load' | 'scroll' = 'scroll';
  export let startDelay = 0;
</script>

<ol class="relative ml-2 mt-4 border-l border-rule pl-6 sm:ml-3 sm:pl-6">
  {#each items as item, index}
    {#if mode === 'load'}
      <li
        class="load-reveal relative pb-7 last:pb-0"
        style:--load-delay={`${startDelay + index * 110}ms`}
      >
        <span class="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-ink"></span>
        <time class="text-[13px] font-bold text-muted">{item.date}</time>
        <h3 class="mt-2 text-[20px] font-extrabold leading-tight tracking-normal">{item.title}</h3>
        <p class="mt-1 text-[14.5px] font-semibold leading-snug text-muted sm:text-[15px]">{item.body}</p>
      </li>
    {:else}
      <li class="relative pb-7 last:pb-0" use:reveal={{ delay: index * 90 }}>
        <span class="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-ink"></span>
        <time class="text-[13px] font-bold text-muted">{item.date}</time>
        <h3 class="mt-2 text-[20px] font-extrabold leading-tight tracking-normal">{item.title}</h3>
        <p class="mt-1 text-[14.5px] font-semibold leading-snug text-muted sm:text-[15px]">{item.body}</p>
      </li>
    {/if}
  {/each}
</ol>
