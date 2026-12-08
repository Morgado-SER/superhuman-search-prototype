import { reactive, computed } from 'vue'
import { QUERY, BADGE_QUERY, LOADING_MS, NEUTRAL_MOMENTS, RESULTS_FULL, COPY } from '../data.js'

/**
 * Search journey state machine (Figma: "Neutral path V.02").
 *
 * phase:
 *   idle     query typed, nothing running yet
 *   loading  "Looking at the documents" / "Refining your search" with Cancel
 *   clarify  Superhuman asks a question; chips are the options (level 1, then level 2)
 *   results  result list (full = happy path, narrowed = chips applied)
 *   empty    "No results found"
 *
 * Applied chips live in `state.chips` (max 2, one per clarification level).
 */
export function useSearchFlow() {
  const state = reactive({
    path: 'happy', // happy | neutral | bad
    moment: 'one', // neutral path: one (1 clarifying question) | two (2 clarifying questions)
    happyVariant: 'standard', // happy path: standard | badges ("Highlighted terms")
    phase: 'idle',
    query: QUERY,
    chips: [], // applied chip ids, index = clarification level - 1
    level: 1, // clarification level currently being asked
    loadingLabel: COPY.looking,
  })

  let timer = null
  const clearTimer = () => {
    if (timer) clearTimeout(timer)
    timer = null
  }

  const moment = computed(() => NEUTRAL_MOMENTS[state.moment])
  const chipLabel = (level, id) => moment.value.levels[level - 1].chips.find((c) => c.id === id).label
  const appliedChips = computed(() => state.chips.map((id, i) => ({ id, label: chipLabel(i + 1, id) })))
  const isNarrowed = computed(() => state.chips.length > 0)
  const clarify = computed(() => moment.value.levels[state.level - 1])

  // Rows shown in the result list: the full happy-path list, or what the chips narrowed down to.
  const results = computed(() => {
    const rows = isNarrowed.value ? moment.value.results : RESULTS_FULL
    return { rows, total: isNarrowed.value ? rows.length : 12 }
  })

  function loadThen(label, next) {
    clearTimer()
    state.phase = 'loading'
    state.loadingLabel = label
    timer = setTimeout(() => {
      timer = null
      next()
    }, LOADING_MS)
  }

  function reset() {
    clearTimer()
    state.phase = 'idle'
    state.chips = []
    state.level = 1
    state.loadingLabel = COPY.looking
  }

  /** Kick off the search for the current path. */
  function run() {
    if (!state.query.trim()) return
    reset()
    loadThen(COPY.looking, () => {
      if (state.path === 'happy') state.phase = 'results'
      else if (state.path === 'bad') state.phase = 'empty'
      else {
        state.level = 1
        state.phase = 'clarify'
      }
    })
  }

  /** The user picked a chip for the question currently shown. */
  function pickChip(id) {
    const level = state.level
    const chip = clarify.value.chips.find((c) => c.id === id)
    state.chips = [...state.chips.slice(0, level - 1), id]
    loadThen(COPY.refining, () => {
      if (chip.leads === 'next') {
        state.level = level + 1
        state.phase = 'clarify'
      } else {
        state.phase = chip.leads === 'results' ? 'results' : 'empty'
      }
    })
  }

  /**
   * × on an applied chip (dev notes in Figma):
   * - removing the last chip returns to the clarification question it answered
   * - removing the first chip returns to the main question (level 1)
   *   (what happens to a remaining second chip is marked "needs definition", so it is dropped)
   */
  function removeChip(index) {
    clearTimer()
    if (index === 0) {
      state.chips = []
      state.level = 1
    } else {
      state.chips = state.chips.slice(0, index)
      state.level = index + 1
    }
    state.phase = 'clarify'
  }

  function cancel() {
    reset()
  }

  const highlight = computed(() => state.path === 'happy' && state.happyVariant === 'badges')
  const applyQuery = () => {
    if (state.path === 'neutral') state.query = moment.value.query
    else state.query = highlight.value ? BADGE_QUERY : QUERY
  }

  function setPath(path) {
    state.path = path
    applyQuery()
    run()
  }

  function setHappyVariant(key) {
    state.happyVariant = key
    applyQuery()
    run()
  }

  function setMoment(key) {
    state.moment = key
    applyQuery()
    run()
  }

  function clearQuery() {
    reset()
    state.query = ''
  }

  return {
    state,
    appliedChips,
    highlight,
    isNarrowed,
    clarify,
    results,
    run,
    reset,
    cancel,
    pickChip,
    removeChip,
    setPath,
    setMoment,
    setHappyVariant,
    clearQuery,
  }
}
