<script setup>
defineProps({
  label: String,
  removable: Boolean,
  disabled: Boolean,
})
defineEmits(['click', 'remove'])
</script>

<template>
  <component
    :is="removable ? 'span' : 'button'"
    class="chip"
    :class="{ 'chip--disabled': disabled }"
    :type="removable ? undefined : 'button'"
    :disabled="removable ? undefined : disabled"
    @click="!removable && $emit('click')"
  >
    <span class="chip__label">{{ label }}</span>
    <button v-if="removable" class="chip__remove" type="button" :aria-label="`Remove ${label}`" @click.stop="$emit('remove')">
      <img src="/assets/icons/chip-remove.svg" alt="" />
    </button>
  </component>
</template>
