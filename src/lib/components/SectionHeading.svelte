<script lang="ts">
  export let id: string;
  export let label: string;
</script>

<div class="section-heading">
  <h2 {id}>{label} <span aria-hidden="true">→</span></h2>
</div>

<style>
  .section-heading {
    border-bottom: 1px solid #214366;
    padding-bottom: 0.55rem;
  }

  .section-heading h2 {
    font-size: 29px;
    font-weight: 400;
    line-height: 1;
    letter-spacing: 0;
  }

  @media (max-width: 640px) {
    .section-heading h2 {
      font-size: 27px;
    }
  }
</style>
