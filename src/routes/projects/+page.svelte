<script lang="ts">
  import PageFrame from '$lib/components/PageFrame.svelte';
  import ProjectList from '$lib/components/ProjectList.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import { projects } from '$lib/data';
  import { reveal } from '$lib/actions/reveal';
</script>

<svelte:head>
  <title>Projects | Aidan Lau</title>
  <meta name="description" content="Selected projects by Aidan Lau." />
</svelte:head>

<PageFrame>
  <section aria-labelledby="projects-heading">
    <p class="load-reveal text-[13px] font-extrabold uppercase text-accent" style:--load-delay="80ms">
      Selected Work
    </p>
    <h1
      id="projects-heading"
      class="load-reveal mt-4 text-[clamp(3rem,8vw,4.35rem)] font-extrabold leading-none"
      style:--load-delay="160ms"
    >
      Projects
    </h1>
    <p
      class="load-reveal mt-5 max-w-[620px] text-[17px] font-semibold leading-[1.5] text-muted"
      style:--load-delay="280ms"
    >
      Work across AI, linguistics, cloud infrastructure, framed around detailing the
      problem, architecture, and the result.
    </p>

    <div class="mt-12" use:reveal>
      <SectionHeading id="project-list-heading" label="Featured" />
    </div>
    <ProjectList items={projects} />
  </section>

  <section class="mt-16 border-t border-rule pt-8" use:reveal>
    <h2 class="text-[24px] font-extrabold">More soon</h2>
    <p class="mt-3 max-w-[560px] text-[16px] font-semibold leading-[1.5] text-muted">
      I&apos;m still writing up the details behind several projects, including process notes,
      technical decisions, and what I&apos;d improve next.
    </p>
  </section>
</PageFrame>
