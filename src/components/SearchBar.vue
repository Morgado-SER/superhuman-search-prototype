<script setup>
import { ref, computed, nextTick } from 'vue'
import { HIGHLIGHT_TERMS } from '../data.js'

const props = defineProps({
  modelValue: String,
  closable: Boolean,
  // "Highlighted terms": recognised words are shown as badges while the field is not being edited.
  highlight: Boolean,
})
const emit = defineEmits(['update:modelValue', 'submit', 'clear', 'dismiss'])

const input = ref(null)
const editing = ref(false)

// Split the query into plain words and recognised terms (case-insensitive).
const tokens = computed(() => {
  const text = props.modelValue || ''
  const pattern = new RegExp(`(${HIGHLIGHT_TERMS.map((t) => t.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  const out = []
  for (const part of text.split(pattern)) {
    if (!part) continue
    const term = HIGHLIGHT_TERMS.find((t) => t.text.toLowerCase() === part.toLowerCase())
    if (term) out.push({ text: part, tip: term.tip })
    else for (const word of part.split(/\s+/).filter(Boolean)) out.push({ text: word })
  }
  return out
})
const showTokens = computed(() => props.highlight && !editing.value && !!props.modelValue)

async function startEdit() {
  editing.value = true
  await nextTick()
  input.value?.focus()
}
function onEnter() {
  emit('submit')
  input.value?.blur()
}
</script>

<template>
  <div class="search-area">
    <label class="search-field">
      <img class="search-field__icon" src="/assets/icons/search.svg" alt="" />

      <div
        v-if="showTokens"
        class="search-field__tokens"
        role="textbox"
        tabindex="0"
        aria-label="Search query"
        @click="startEdit"
        @focus="startEdit"
      >
        <template v-for="(t, i) in tokens" :key="i">
          <span v-if="t.tip" class="term">
            <span class="term__text">{{ t.text }}</span>
            <span class="tooltip" role="tooltip">{{ t.tip }}</span>
          </span>
          <span v-else class="word">{{ t.text }}</span>
        </template>
      </div>
      <input
        v-else
        ref="input"
        class="search-field__input"
        type="text"
        :value="modelValue"
        placeholder="Search"
        aria-label="Search query"
        @input="emit('update:modelValue', $event.target.value)"
        @keydown.enter="onEnter"
        @blur="editing = false"
      />

      <button class="icon-btn" type="button" aria-label="Clear search" @click.prevent="emit('clear')">
        <img src="/assets/icons/close.svg" alt="" />
      </button>
      <span class="superhuman-btn">
        <img class="superhuman-btn__bloom" src="/assets/icons/superhuman.svg" alt="" />
        <span class="superhuman-btn__label">Superhuman</span>
        <button
          v-if="closable"
          class="superhuman-btn__x"
          type="button"
          aria-label="Turn off Superhuman search"
          @click.prevent="emit('dismiss')"
        >
          <img src="/assets/icons/chip-close.svg" alt="" />
        </button>
        <!-- Dropdown: contents are not defined in Figma yet -->
        <span v-else class="superhuman-btn__x" aria-hidden="true"><img src="/assets/icons/chevron-down.svg" alt="" /></span>
      </span>
    </label>
  </div>
</template>
