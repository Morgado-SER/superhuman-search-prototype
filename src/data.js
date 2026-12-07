// Mock content for the Superhuman search journey, version 2
// (Figma: "Neutral path V.02", WebCube Mockups 14.5).

export const QUERY = '2023/193'
// Query used by the Happy path variant "Highlighted terms" (Figma frame "80").
export const BADGE_QUERY = 'all invoices for Nextverse from last year'

// Words recognised in the query and shown as badges. Tooltip texts are placeholders for now.
export const HIGHLIGHT_TERMS = [
  { text: 'invoices', tip: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { text: 'Nextverse', tip: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' },
  { text: 'last year', tip: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco.' },
]

// Delay (ms) before the mocked search "returns".
export const LOADING_MS = 1600

// Two levels of clarification (neutral path).
export const CLARIFY = [
  {
    // Level 1: what kind of record is "2023/193"?
    question: (query) => `Could you specify what type of record or document you mean by “${query}”?`,
    chips: [
      { id: 'contracts', label: 'Contracts' },
      { id: 'purchase-orders', label: 'Purchase Orders' },
      { id: 'insurance-claims', label: 'Insurance Claims' },
      { id: 'invoices', label: 'Invoices' },
    ],
  },
  {
    // Level 2: shown when level 1 returned nothing. Copy is still a placeholder in Figma.
    question: () => '[This is a placeholder question]',
    chips: [
      { id: 'creation-date', label: 'Creation date' },
      { id: 'last-modified', label: 'Last modified' },
      { id: 'last-updated', label: 'Last updated' },
    ],
  },
]

// ** marks bold (matched terms)
export const RESULTS_FULL = [
  { title: 'Invoice INV-2025-1204', date: 'Dec 4, 2025', snippet: '..this **invoice** reflects monthly service charges for **Nextverse** IT support and maintenance...' },
  { title: 'Invoice INV-2025-1111', date: 'Nov 29, 2025', snippet: '...the **invoice** includes additional facility maintenance services performed in Q1 for **Nextverse**...' },
  { title: 'Invoice INV-2025-0912', date: 'Oct 7, 2025', snippet: '...this **invoice** covers cloud infrastructure usage for **Nextverse** in April...' },
  { title: 'Invoice INV-2025-0804', date: 'Sep 12, 2025', snippet: '...security services **invoice** issued according to contract CN-2024-0311...' },
  { title: 'Invoice INV-2025-0729', date: 'Aug 25, 2025', snippet: '...this **invoice** includes additional storage and compute overages for...' },
  { title: 'Invoice INV-2025-0612', date: 'Jul 18, 2025', snippet: '...logistics service **invoice** for international shipment handling of...' },
  { title: 'Invoice INV-2025-0533', date: 'Jun 30, 2025', snippet: '...lease-related **invoice** for office space in Berlin...' },
  { title: 'Invoice INV-2025-0402', date: 'May 5, 2025', snippet: '...temporary staffing **invoice** covering December resources...' },
]

// Narrowed (chip) results show the first 3 rows.
export const RESULTS_NARROWED = RESULTS_FULL.slice(0, 3)

// Copy taken from the Figma frames.
export const COPY = {
  looking: 'Looking at the documents',
  refining: 'Refining your search',
  noneTitle: 'No results found',
  noneLines: ['Please try again. If possible try to give more context', 'to get better results.'],
  showAll: (query) => `Show all results for “${query}” in full view`,
}

// The three journeys.
export const PATHS = {
  happy: { label: 'Happy', hint: 'Direct hit: loading → 12 results' },
  neutral: { label: 'Neutral', hint: 'Needs clarification: pick chips to narrow down' },
  bad: { label: 'Bad', hint: 'Loading → no results' },
}

// Neutral path: which Figma branch to play. The user still picks the chips freely.
export const NEUTRAL_SCENARIOS = {
  narrow: { label: 'First chip finds results' },
  refine: { label: 'Second chip finds results' },
  deadEnd: { label: 'Nothing found (dead end)' },
}

// Happy path variants.
export const HAPPY_VARIANTS = {
  standard: { label: 'Standard' },
  badges: { label: 'Highlighted terms' },
}
