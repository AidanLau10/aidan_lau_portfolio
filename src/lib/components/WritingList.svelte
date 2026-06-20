<script lang="ts">
  import { reveal } from '$lib/actions/reveal';

  export let items: string[] = [];
</script>

<div class="mt-5 grid gap-3">
  {#each items as essay, index}
    <a
      href="https://example.com"
      class="group flex items-center justify-between gap-5 border-b border-rule py-4 text-paper transition hover:border-accent"
      use:reveal={{ delay: index * 80 }}
    >
      <span class="text-[18px] font-bold leading-snug">{essay}</span>
      <span class="shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-accent">→</span>
    </a>
  {/each}
</div>
