<script lang="ts">
  import FocusStrip from '$lib/components/FocusStrip.svelte';
  import PageFrame from '$lib/components/PageFrame.svelte';
  import ProjectList from '$lib/components/ProjectList.svelte';
  import SectionHeading from '$lib/components/SectionHeading.svelte';
  import Timeline from '$lib/components/Timeline.svelte';
  import ContactFooter from '$lib/components/ContactFooter.svelte';
  import { focusItems, projects, updates } from '$lib/data';
  import { reveal } from '$lib/actions/reveal';

  const featuredProjects = projects.slice(0, 2);
</script>

<svelte:head>
  <title>Aidan Lau | Computer Science Student & Developer</title>
  <meta
    name="description"
    content="Aidan Lau is a computer science student building practical systems across AI, infrastructure, and performance-focused software."
  />
</svelte:head>

<PageFrame>
  <section aria-labelledby="home-heading">
    <h1
      id="home-heading"
      class="load-reveal max-w-[770px] text-[clamp(3.35rem,9vw,4.6rem)] font-extrabold leading-[0.97] tracking-normal"
      style:--load-delay="120ms"
    >
      Team player.
      <span class="block font-normal text-soft">Focused on outcomes.</span>
    </h1>

    <p
      class="load-reveal mt-6 max-w-[790px] text-[16px] font-semibold leading-[1.45] text-muted sm:text-[17px]"
      style:--load-delay="260ms"
    >
      Hi, I&apos;m Aidan. I&apos;m an incoming UCLA student studying computer science and
      linguistics. I build software across AI, cloud infrastructure, and backend systems,
      with an emphasis on clear architecture and measurable results.
    </p>

    <FocusStrip items={focusItems} delay="340ms" />
  </section>

  <section class="mt-24 sm:mt-[92px]" aria-labelledby="updates-heading">
    <div class="load-reveal" style:--load-delay="480ms">
      <SectionHeading id="updates-heading" label="Updates" />
    </div>

    <Timeline items={updates} mode="load" startDelay={580} />
  </section>

  <section class="mt-24 sm:mt-28" aria-labelledby="projects-heading">
    <div use:reveal>
      <div class="flex items-end justify-between gap-6 border-b border-rule pb-2">
        <h2 id="projects-heading" class="text-[29px] font-normal leading-none">Projects <span aria-hidden="true">→</span></h2>
        <a href="/projects" class="text-[15px] font-extrabold text-muted transition hover:text-accent">
          View all
        </a>
      </div>
    </div>

    <ProjectList items={featuredProjects} />
  </section>

  <ContactFooter />
</PageFrame>
