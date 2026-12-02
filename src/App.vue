<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import SearchPanel from './components/SearchPanel.vue'
import ProtoControls from './components/ProtoControls.vue'
import { useSearchFlow } from './composables/useSearchFlow.js'

const STAGE_W = 1440
const STAGE_H = 1024

const flow = useSearchFlow()
const scale = ref(1)
const toast = ref('')
let toastTimer = null

function fit() {
  scale.value = Math.min(1, window.innerWidth / STAGE_W)
}
function showToast(msg) {
  toast.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = ''), 2200)
}
function onKey(e) {
  if (e.key === 'Escape') flow.reset()
}

onMounted(() => {
  fit()
  window.addEventListener('resize', fit)
  window.addEventListener('keydown', onKey)
  flow.run() // start on the chosen path straight away
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', fit)
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div class="viewport" :style="{ height: STAGE_H * scale + 'px' }">
    <div class="stage" :style="{ width: STAGE_W + 'px', height: STAGE_H + 'px', transform: `scale(${scale})` }">
      <img class="backdrop backdrop--header" src="/assets/backdrop/header.png" alt="" />
      <img class="backdrop backdrop--dashboard" src="/assets/backdrop/dashboard.png" alt="" />
      <div class="scrim"></div>
      <SearchPanel :flow="flow" @toast="showToast" />
    </div>
  </div>
  <ProtoControls :flow="flow" />
  <div class="toast" :class="{ 'is-on': toast }" role="status" aria-live="polite">{{ toast }}</div>
</template>
