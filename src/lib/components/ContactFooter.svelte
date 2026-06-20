<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
</script>

<footer class="mt-24 border-t border-rule pt-8" use:reveal>
  <div class="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
    <div>
      <p class="text-[13px] font-extrabold uppercase text-accent">Contact</p>
      <h2 class="mt-3 text-[30px] font-extrabold leading-tight sm:text-[34px]">
        Want to build something together?
      </h2>
      <p class="mt-3 max-w-[560px] text-[16px] font-semibold leading-[1.5] text-muted">
        I&apos;m open to projects, hackathons, and engineering opportunities where thoughtful
        technical work can make a practical difference.
      </p>
    </div>

    <div class="flex flex-wrap gap-3">
      <a
        href="mailto:aidanlau10@ucla.edu"
        class="rounded-md border border-accent px-4 py-2 text-[15px] font-extrabold text-paper transition hover:-translate-y-0.5 hover:bg-accent hover:text-ink"
      >
        Email me
      </a>
      <a
        href="https://www.linkedin.com/in/aidan-lau/"
        class="rounded-md border border-rule px-4 py-2 text-[15px] font-extrabold text-soft transition hover:-translate-y-0.5 hover:border-accent hover:text-paper"
      >
        LinkedIn
      </a>
    </div>
  </div>
</footer>
