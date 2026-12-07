<script setup>
defineProps({ modelValue: String, closable: Boolean })
const emit = defineEmits(['update:modelValue', 'submit', 'clear', 'dismiss'])
</script>

<template>
  <div class="search-area">
    <label class="search-field">
      <img class="search-field__icon" src="/assets/icons/search.svg" alt="" />
      <input
        class="search-field__input"
        type="text"
        :value="modelValue"
        placeholder="Search"
        aria-label="Search query"
        @input="emit('update:modelValue', $event.target.value)"
        @keydown.enter="emit('submit')"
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
