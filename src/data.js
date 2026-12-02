// Mock content for the Superhuman search journey (Figma: "New superhuman search results approach").

export const QUERY = 'all invoices for Nextverse from last year'

// Delay (ms) before the mocked search "returns".
export const LOADING_MS = 1600

export const CLARIFY = {
  question: 'Which invoice type are you looking for?',
  chips: [
    { id: 'customer', label: 'Customer invoices' },
    { id: 'supplier', label: 'Supplier invoices' },
  ],
}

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

// Copy kept verbatim from the Figma frames.
export const COPY = {
  looking: 'Looking at the documents',
  lookingAt: (label) => `Looking at “${label.toLowerCase()}”`,
  noneTitle: 'No results found',
  noneGeneric: ['We couldn’t find any results that matched.', 'Try refining your search.'],
  noneForChip: (label) => [`No results for “${label.toLowerCase()}”.`, 'Please select try again.'],
  noChipResults: (label) => `No ${label.toLowerCase()} found for Nextverse from last year.`,
  showAll: `Show all results for “${QUERY}” in full view`,
  startOver: 'Clear and start over',
}

// The three journeys from Figma.
export const PATHS = {
  happy: { label: 'Happy', hint: 'Direct hit: loading → 12 results' },
  neutral: { label: 'Neutral', hint: 'Needs clarification: pick a chip to narrow down' },
  bad: { label: 'Bad', hint: 'Loading → no results' },
}

// Neutral path: which clarifying chips actually return results.
export const NEUTRAL_OUTCOMES = {
  supplier: { label: 'Only Supplier works', chips: ['supplier'] },
  customer: { label: 'Only Customer works', chips: ['customer'] },
  both: { label: 'Both work', chips: ['customer', 'supplier'] },
  none: { label: 'Neither works', chips: [] },
}
