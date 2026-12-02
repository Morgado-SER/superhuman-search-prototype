<script setup>
defineProps({ title: String, footer: String })
</script>

<template>
  <section class="widget">
    <div class="widget__heading">
      <h3>{{ title }}</h3>
      <button class="widget__expand" type="button" aria-label="Expand"><img src="/assets/dash/maximize.svg" alt="" /></button>
    </div>
    <div class="widget__content"><slot /></div>
    <div v-if="footer" class="widget__footer">
      <span>{{ footer }}</span><img src="/assets/dash/chevron-right.svg" alt="" />
    </div>
  </section>
</template>
