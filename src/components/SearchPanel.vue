<script setup>
import { computed } from 'vue'
import SearchBar from './SearchBar.vue'
import Chip from './Chip.vue'
import ResultRow from './ResultRow.vue'
import { COPY, RESULTS_FULL, RESULTS_NARROWED } from '../data.js'

const props = defineProps({ flow: Object })
defineEmits(['toast'])
const { state } = props.flow

const rows = computed(() => (props.flow.isNarrowed.value ? RESULTS_NARROWED : RESULTS_FULL))
const total = computed(() => (props.flow.isNarrowed.value ? RESULTS_NARROWED.length : 12))
const showTags = computed(() => state.chips.length > 0 && state.phase !== 'idle')
// First loading state is the focused one in Figma: Superhuman shows × there.
const closable = computed(() => state.phase === 'loading' && state.chips.length === 0)
</script>

<template>
  <div class="panel" :class="`panel--${state.phase}`">
    <SearchBar
      v-model="state.query"
      :closable="closable"
      :highlight="flow.highlight.value"
      @submit="flow.run()"
      @clear="flow.clearQuery()"
      @dismiss="flow.reset()"
    />

    <div v-if="showTags" class="tag-row">
      <Chip
        v-for="(chip, i) in flow.appliedChips.value"
        :key="chip.id"
        :label="chip.label"
        removable
        @remove="flow.removeChip(i)"
      />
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
      <div class="clarify">
        <img class="clarify__bloom" src="/assets/icons/superhuman-sm.svg" alt="" />
        <p class="clarify__question">{{ flow.clarify.value.question(state.query) }}</p>
        <div class="clarify__chips">
          <Chip
            v-for="chip in flow.clarify.value.chips"
            :key="chip.id"
            :label="chip.label"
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
        <button class="footer-row" type="button" @click="$emit('toast', 'Opens a dedicated page with all results in a table')">
          <img src="/assets/icons/search-row.svg" alt="" />
          <span>{{ COPY.showAll(state.query) }}</span>
          <img src="/assets/icons/arrow-right.svg" alt="" />
        </button>
      </div>
    </div>

    <!-- Empty -->
    <div v-else-if="state.phase === 'empty'" class="body body--empty">
      <h2 class="empty__title">{{ COPY.noneTitle }}</h2>
      <p v-for="line in COPY.noneLines" :key="line" class="empty__line">{{ line }}</p>
    </div>
  </div>
</template>
