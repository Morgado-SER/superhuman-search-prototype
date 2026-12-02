<script setup>
import { computed } from 'vue'
import SearchBar from './SearchBar.vue'
import Chip from './Chip.vue'
import ResultRow from './ResultRow.vue'
import { CLARIFY, COPY, RESULTS_FULL, RESULTS_NARROWED } from '../data.js'

const props = defineProps({ flow: Object })
defineEmits(['toast'])
const { state } = props.flow

const rows = computed(() => (props.flow.isNarrowed.value ? RESULTS_NARROWED : RESULTS_FULL))
const total = computed(() => (props.flow.isNarrowed.value ? RESULTS_NARROWED.length : 12))
// Set when a previously picked chip returned nothing and we ask again.
const lastTriedLabel = computed(() => {
  const id = state.triedChips[state.triedChips.length - 1]
  return id ? CLARIFY.chips.find((c) => c.id === id).label : null
})
const showTag = computed(() => state.selectedChip && ['loading', 'results'].includes(state.phase))
</script>

<template>
  <div class="panel" :class="`panel--${state.phase}`">
    <SearchBar
      v-model="state.query"
      @submit="flow.run()"
      @clear="flow.clearQuery()"
      @dismiss="flow.reset()"
    />

    <div v-if="showTag" class="tag-row">
      <Chip :label="flow.selectedChipLabel.value" removable @remove="flow.removeChip()" />
    </div>

    <!-- Loading -->
    <div v-if="state.phase === 'loading'" class="body body--pad">
      <div class="status-bar">
        <span class="status-bar__text">{{ state.loadingLabel }}</span>
        <button class="cancel-btn" type="button" @click="flow.cancel()">
          <img src="/assets/icons/chip-remove.svg" alt="" class="cancel-btn__x" />
          Cancel
        </button>
      </div>
    </div>

    <!-- Clarifying question (neutral path) -->
    <div v-else-if="state.phase === 'clarify'" class="body body--pad">
      <p v-if="lastTriedLabel" class="notice">{{ COPY.noChipResults(lastTriedLabel) }}</p>
      <div class="clarify">
        <img class="clarify__bloom" src="/assets/icons/superhuman-sm.svg" alt="" />
        <p class="clarify__question">{{ CLARIFY.question }}</p>
        <div class="clarify__chips">
          <Chip
            v-for="chip in flow.chips"
            :key="chip.id"
            :label="chip.label"
            :disabled="state.triedChips.includes(chip.id)"
            @click="flow.pickChip(chip.id)"
          />
        </div>
      </div>
    </div>

    <!-- Results -->
    <div v-else-if="state.phase === 'results'" class="body body--results">
      <div class="results">
        <div class="results__title">Search results <span>({{ total }})</span></div>
        <ResultRow v-for="r in rows" :key="r.title" v-bind="r" />
      </div>
      <div class="footer-rows">
        <button class="footer-row" type="button" @click="$emit('toast', 'Would open the full results view')">
          <img src="/assets/icons/search-row.svg" alt="" />
          <span>{{ COPY.showAll }}</span>
          <img src="/assets/icons/arrow-right.svg" alt="" />
        </button>
      </div>
    </div>

    <!-- Empty / dead end -->
    <div v-else-if="state.phase === 'empty'" class="body body--empty">
      <h2 class="empty__title">{{ COPY.noneTitle }}</h2>
      <p v-for="line in state.emptyLines" :key="line" class="empty__line">{{ line }}</p>
      <button class="link-btn" type="button" @click="flow.reset()">{{ COPY.startOver }}</button>
    </div>
  </div>
</template>
