<script setup>
import { computed } from 'vue'
const props = defineProps({ title: String, date: String, snippet: String })

// "**word**" in the mock data marks matched (bold) terms.
const parts = computed(() =>
  props.snippet.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((t) =>
    t.startsWith('**') ? { bold: true, text: t.slice(2, -2) } : { bold: false, text: t },
  ),
)
</script>

<template>
  <button class="result-row" type="button">
    <img class="result-row__icon" src="/assets/icons/doc-pdf.svg" alt="" />
    <span class="result-row__text">
      <span class="result-row__title">{{ title }}</span>
      <span class="result-row__snippet"><template v-for="(p, i) in parts" :key="i"><b v-if="p.bold">{{ p.text }}</b><template v-else>{{ p.text }}</template></template></span>
    </span>
    <span class="result-row__date">{{ date }}</span>
  </button>
</template>
