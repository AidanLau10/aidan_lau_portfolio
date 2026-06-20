<script lang="ts">
  import type { Project } from '$lib/data';
  import { reveal } from '$lib/actions/reveal';

  export let items: Project[] = [];
</script>

<div class="mt-7 divide-y divide-transparent">
  {#each items as project, index}
    <article
      class="group grid gap-7 py-9 sm:grid-cols-[1fr_350px] sm:items-center sm:gap-10 sm:py-10"
      use:reveal={{ delay: index * 100 }}
    >
      <div>
        <time class="text-[14px] font-bold text-muted">{project.date}</time>
        <h3 class="mt-3 text-[30px] font-extrabold leading-none tracking-normal sm:text-[31px]">
          {project.title}
        </h3>
        <p class="mt-4 max-w-[340px] text-[16px] font-semibold leading-[1.45] text-paper">
          {project.summary}
        </p>
        <a
          href={project.href}
          class="mt-3 inline-flex items-center gap-1 text-[16px] font-medium text-muted transition hover:translate-x-1 hover:text-accent"
        >
          {project.label}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <a
        href={project.href}
        class="block overflow-hidden rounded-md bg-panel shadow-image outline-none transition duration-300 hover:-translate-y-1 hover:scale-[1.015] focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
      >
        <img
          src={project.image}
          alt={project.alt}
          width="400"
          height="300"
          loading={index === 0 ? 'eager' : 'lazy'}
          class="aspect-[16/9] h-auto w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </a>
    </article>
  {/each}
</div>
