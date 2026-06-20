<script lang="ts">
  import PageFrame from '$lib/components/PageFrame.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import WritingList from '$lib/components/WritingList.svelte';
  import { reveal } from '$lib/actions/reveal';
  import { essays } from '$lib/data';
</script>

<svelte:head>
  <title>Writing | Aidan Lau</title>
  <meta name="description" content="Writing and notes by Aidan Lau." />
</svelte:head>

<PageFrame>
  <section aria-labelledby="writing-heading">
    <p class="load-reveal text-[13px] font-extrabold uppercase text-accent" style:--load-delay="80ms">
      Notes
    </p>
    <h1
      id="writing-heading"
      class="load-reveal mt-4 text-[clamp(3rem,8vw,4.35rem)] font-extrabold leading-none"
      style:--load-delay="160ms"
    >
      Writing
    </h1>
    <p
      class="load-reveal mt-5 max-w-[650px] text-[17px] font-semibold leading-[1.5] text-muted"
      style:--load-delay="280ms"
    >
      Notes on systems, infrastructure, AI, and the engineering decisions behind reliable
      software.
    </p>

    <div class="mt-12" use:reveal>
      <SectionHeading id="writing-list-heading" label="Recent" />
    </div>
    <WritingList items={essays} />
  </section>
</PageFrame>
