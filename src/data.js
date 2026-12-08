// Mock content for the Superhuman search journey, version 2
// (Figma: "Neutral path V.02", WebCube Mockups 14.5).

export const QUERY = '2023/193'
// Query used by the Happy path variant "Highlighted terms" (Figma frame "80").
export const BADGE_QUERY = 'all invoices for Nextverse from last year'

// Words recognised in the query and shown as badges, with the tooltip shown on hover.
export const HIGHLIGHT_TERMS = [
  { text: 'invoices', tip: 'Document type = invoices' },
  { text: 'Nextverse', tip: 'Customer name = Nextverse' },
  { text: 'last year', tip: 'Contract date = 01/01/2026 to 31/12/2026' },
]

// Delay (ms) before the mocked search "returns".
export const LOADING_MS = 1600

// Neutral path: two moments, each a short scripted journey.
// Every chip says where it leads: 'next' (second question), 'results' or 'empty'.
// `guide: true` marks the chip the presenter must click to reach the results
// (it gets a short attention animation).
export const NEUTRAL_MOMENTS = {
  one: {
    label: '1 clarifying question = results',
    query: '2023/193',
    levels: [
      {
        question: (query) => `Could you specify what type of record or document you mean by “${query}”?`,
        chips: [
          { id: 'contracts', label: 'Contracts', leads: 'results', guide: true },
          { id: 'purchase-orders', label: 'Purchase Orders', leads: 'empty' },
          { id: 'insurance-claims', label: 'Insurance Claims', leads: 'empty' },
          { id: 'invoices', label: 'Invoices', leads: 'empty' },
        ],
      },
    ],
    // One PDF with the same name as the query.
    results: [
      { title: '2023/193', date: 'Mar 14, 2023', snippet: '...master services **contract** reference **2023/193**, valid for the 2023 term...' },
    ],
  },
  two: {
    label: '2 clarifying question = results',
    query: 'Show me all contracts from last year',
    levels: [
      {
        question: () => 'Which type of contracts do you want to see?',
        chips: [
          { id: 'customer', label: 'Customer', leads: 'next', guide: true },
          { id: 'supplier', label: 'Supplier', leads: 'empty' },
          { id: 'legal', label: 'Legal Contracts', leads: 'empty' },
        ],
      },
      {
        question: () => 'Which date should I use for “last year”?',
        chips: [
          { id: 'signature-date', label: 'Signature date', leads: 'results', guide: true },
          { id: 'start-date', label: 'Start date', leads: 'empty' },
          { id: 'last-updated', label: 'Last updated', leads: 'empty' },
        ],
      },
    ],
    results: [
      { title: 'Customer Contract CN-2026-0412', date: 'Nov 18, 2026', snippet: '...**customer** **contract** signed on **Nov 18, 2026** for Nextverse managed services...' },
      { title: 'Customer Contract CN-2026-0377', date: 'Oct 2, 2026', snippet: '...**customer** **contract** for software licensing, **signed** by both parties on **Oct 2, 2026**...' },
      { title: 'Customer Contract CN-2026-0291', date: 'Aug 21, 2026', snippet: '...**customer** **contract** covering support and maintenance, **signature date** **Aug 21, 2026**...' },
      { title: 'Customer Contract CN-2026-0148', date: 'Jun 9, 2026', snippet: '...annual **customer** **contract** renewal executed on **Jun 9, 2026**...' },
      { title: 'Customer Contract CN-2026-0033', date: 'Mar 3, 2026', snippet: '...framework **customer** **contract** with onboarding services, **signed** **Mar 3, 2026**...' },
    ],
  },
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

// Happy path variants.
export const HAPPY_VARIANTS = {
  standard: { label: 'Standard' },
  badges: { label: 'Highlighted terms' },
}
