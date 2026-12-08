<script setup>
import { PATHS, NEUTRAL_MOMENTS, HAPPY_VARIANTS } from '../data.js'
defineProps({ flow: Object })
</script>

<template>
  <div class="proto" aria-label="Prototype controls">
    <span class="proto__label">Path</span>
    <div class="proto__seg" role="radiogroup" aria-label="Journey path">
      <button
        v-for="(p, key) in PATHS"
        :key="key"
        type="button"
        role="radio"
        :aria-checked="flow.state.path === key"
        :class="['proto__seg-btn', `proto__seg-btn--${key}`, { 'is-on': flow.state.path === key }]"
        :title="p.hint"
        @click="flow.setPath(key)"
      >
        {{ p.label }}
      </button>
    </div>

    <template v-if="flow.state.path === 'happy'">
      <span class="proto__label">Variant</span>
      <select class="proto__select" :value="flow.state.happyVariant" @change="flow.setHappyVariant($event.target.value)">
        <option v-for="(v, key) in HAPPY_VARIANTS" :key="key" :value="key">{{ v.label }}</option>
      </select>
    </template>

    <template v-if="flow.state.path === 'neutral'">
      <span class="proto__label">Moment</span>
      <select class="proto__select" :value="flow.state.moment" @change="flow.setMoment($event.target.value)">
        <option v-for="(m, key) in NEUTRAL_MOMENTS" :key="key" :value="key">{{ m.label }}</option>
      </select>
    </template>

    <button class="proto__restart" type="button" @click="flow.run()">Restart</button>
  </div>
</template>
