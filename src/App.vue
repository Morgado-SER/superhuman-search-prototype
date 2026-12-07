<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import SearchPanel from './components/SearchPanel.vue'
import ProtoControls from './components/ProtoControls.vue'
import { useSearchFlow } from './composables/useSearchFlow.js'

const flow = useSearchFlow()
const toast = ref('')
let toastTimer = null

function showToast(msg) {
  toast.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2200)
}
function onKey(e) {
  if (e.key === 'Escape') flow.reset()
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  flow.run() // start on the chosen path straight away
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <main class="app">
    <SearchPanel :flow="flow" @toast="showToast" />
  </main>
  <ProtoControls :flow="flow" />
  <div class="toast" :class="{ 'is-on': toast }" role="status" aria-live="polite">{{ toast }}</div>
</template>
