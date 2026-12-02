import { reactive, computed } from 'vue'
import { QUERY, LOADING_MS, CLARIFY, COPY, NEUTRAL_OUTCOMES } from '../data.js'

/**
 * Search journey state machine (Figma: "New superhuman search results approach").
 *
 * phase:
 *   idle     query typed, nothing running yet
 *   loading  "Looking at …" with Cancel
 *   clarify  Superhuman asks which type; chips are the options
 *   results  result list (full = happy path, narrowed = a chip was picked)
 *   empty    "No results found" (bad path, or neutral dead end)
 */
export function useSearchFlow() {
  const state = reactive({
    path: 'happy', // happy | neutral | bad
    neutralOutcome: 'supplier', // key of NEUTRAL_OUTCOMES
    phase: 'idle',
    query: QUERY,
    selectedChip: null, // chip id currently applied as a tag
    triedChips: [], // chip ids that returned nothing
    loadingLabel: COPY.looking,
    emptyLines: [],
  })

  let timer = null
  const clearTimer = () => {
    if (timer) clearTimeout(timer)
    timer = null
  }

  const chips = CLARIFY.chips
  const chipById = (id) => chips.find((c) => c.id === id)

  const selectedChipLabel = computed(() => (state.selectedChip ? chipById(state.selectedChip).label : null))
  const isNarrowed = computed(() => state.selectedChip !== null)

  function loadThen(label, next) {
    clearTimer()
    state.phase = 'loading'
    state.loadingLabel = label
    timer = setTimeout(() => {
      timer = null
      next()
    }, LOADING_MS)
  }

  /** Reset everything back to the typed-query state. */
  function reset() {
    clearTimer()
    state.phase = 'idle'
    state.selectedChip = null
    state.triedChips = []
    state.emptyLines = []
    state.loadingLabel = COPY.looking
  }

  /** Kick off the search for the current path. */
  function run() {
    if (!state.query.trim()) return
    reset()
    loadThen(COPY.looking, () => {
      if (state.path === 'happy') {
        state.phase = 'results'
      } else if (state.path === 'bad') {
        state.emptyLines = COPY.noneGeneric
        state.phase = 'empty'
      } else {
        state.phase = 'clarify'
      }
    })
  }

  function pickChip(id) {
    if (state.triedChips.includes(id)) return
    const chip = chipById(id)
    state.selectedChip = id
    loadThen(COPY.lookingAt(chip.label), () => {
      const hits = NEUTRAL_OUTCOMES[state.neutralOutcome].chips.includes(id)
      if (hits) {
        state.phase = 'results'
        return
      }
      state.triedChips = [...state.triedChips, id]
      const remaining = chips.filter((c) => !state.triedChips.includes(c.id))
      if (remaining.length) {
        // Not a dead end yet: ask again, previous option greyed out.
        state.selectedChip = null
        state.phase = 'clarify'
      } else {
        // Last option also failed: dead end.
        state.emptyLines = COPY.noneForChip(chip.label)
        state.phase = 'empty'
      }
    })
  }

  /** × on the applied chip tag: drop the filter and ask again. */
  function removeChip() {
    clearTimer()
    state.selectedChip = null
    state.triedChips = []
    state.phase = 'clarify'
  }

  function cancel() {
    reset()
  }

  function setPath(path) {
    state.path = path
    run()
  }

  function setNeutralOutcome(key) {
    state.neutralOutcome = key
    if (state.path === 'neutral') run()
  }

  function clearQuery() {
    reset()
    state.query = ''
  }

  return {
    state,
    chips,
    selectedChipLabel,
    isNarrowed,
    run,
    reset,
    cancel,
    pickChip,
    removeChip,
    setPath,
    setNeutralOutcome,
    clearQuery,
  }
}
