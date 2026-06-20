<script lang="ts">
  import type { FocusItem } from '$lib/data';

  export let items: FocusItem[] = [];
  export let delay = '340ms';
</script>

<dl class="load-reveal mt-8 grid gap-4 border-y border-rule py-5 sm:grid-cols-3" style:--load-delay={delay}>
  {#each items as item}
    <div>
      <dt class="text-[12px] font-extrabold uppercase text-accent">{item.label}</dt>
      <dd class="mt-2 text-[15px] font-semibold leading-snug text-paper">{item.value}</dd>
    </div>
  {/each}
</dl>
