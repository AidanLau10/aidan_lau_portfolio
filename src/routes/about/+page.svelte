<script lang="ts">
  import FocusStrip from '$lib/components/FocusStrip.svelte';
  import PageFrame from '$lib/components/PageFrame.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import headshot from '$lib/assets/images/headshot.png';
  import { aboutStats } from '$lib/data';
</script>

<svelte:head>
  <title>About | Aidan Lau</title>
  <meta
    name="description"
    content="Learn more about Aidan Lau, a computer science student interested in AI, infrastructure, systems, and performance engineering."
  />
</svelte:head>

<PageFrame>
  <section class="grid gap-10 sm:grid-cols-[1fr_290px] sm:items-start" aria-labelledby="about-heading">
    <div>
      <p class="load-reveal text-[13px] font-extrabold uppercase text-accent" style:--load-delay="80ms">
        About
      </p>
      <h1
        id="about-heading"
        class="load-reveal mt-4 max-w-[620px] text-[clamp(3rem,8vw,4.35rem)] font-extrabold leading-[0.98]"
        style:--load-delay="160ms"
      >
        I like understanding how useful systems work.
      </h1>
      <p
        class="load-reveal mt-6 max-w-[620px] text-[17px] font-semibold leading-[1.55] text-muted"
        style:--load-delay="280ms"
      >
        I&apos;m Aidan Lau, an incoming UCLA student studying computer science and linguistics.
        I enjoy taking technical ideas from early experiments to software that can be tested and used by real people.
      </p>
    </div>

    <figure class="load-reveal sm:pt-9" style:--load-delay="360ms">
      <div class="overflow-hidden rounded-md border border-rule bg-panel shadow-image">
        <img
          src={headshot}
          alt="Portrait of Aidan Lau"
          width="700"
          height="875"
          class="aspect-[4/5] h-auto w-full object-cover"
        />
      </div>
    </figure>
  </section>

  <section class="mt-16" aria-labelledby="snapshot-heading">
    <SectionHeading id="snapshot-heading" label="Snapshot" />
    <FocusStrip items={aboutStats} delay="120ms" />
  </section>

  <section class="mt-16 grid gap-10 sm:grid-cols-2" aria-labelledby="more-heading">
    <div>
      <SectionHeading id="more-heading" label="What I Care About" />
      <p class="mt-5 text-[16px] font-semibold leading-[1.55] text-muted">
        I care about architecture that drives me to think deeply, backend systems,
        cloud infrastructure, and performance work where I can work alongside others.
      </p>
    </div>

    <div>
      <SectionHeading id="outside-heading" label="Outside The Editor" />
      <p class="mt-5 text-[16px] font-semibold leading-[1.55] text-muted">
        I&apos;m learning more about C/C++, Linux internals, distributed systems, and low-latency
        design. I also keep exploring how language and AI can make technical tools more useful
        and understandable.
      </p>
    </div>
  </section>
</PageFrame>
