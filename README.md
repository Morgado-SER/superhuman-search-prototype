# Superhuman Search Prototype (v2)

**Live prototype:** https://morgado-ser.github.io/superhuman-search-prototype/

Clickable prototype of the Doxis webCube **Superhuman search** modal, built from the Figma flow
"Neutral path V.02" (WebCube Mockups 14.5). Version 2 shows **only the modal**: no dashboard background and no overlay.

**Stack:** Vue 3 (`<script setup>`) + Vite. Font: Figtree.

> **Version 1** (dashboard background + overlay + modal) is archived: tag [`v1.0`](https://github.com/Morgado-SER/superhuman-search-prototype/tree/v1.0) and branch `archive/v1`.

## Run

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # static build in dist/
```

## Journeys

Use the **Path** picker at the bottom of the page. Switching path restarts the search.

| Path | What happens |
| --- | --- |
| Happy | Loading → "Search results (12)". Variant **Highlighted terms**: query "all invoices for Nextverse from last year" with *invoices*, *Nextverse* and *last year* shown as badges in the input (Figma frame "80"); hover a badge to see its tooltip |
| Neutral | Two moments, picked with the **Moment** dropdown (see below) |
| Bad | Loading → "No results found" |

On the Happy path, the **Variant** dropdown switches between *Standard* and *Highlighted terms*. The badges use the same colors as the chips; the tooltips show the interpreted filter, e.g. "Document type = invoices" (`HIGHLIGHT_TERMS` in `src/data.js`). Click the query to edit it as plain text.

On the Neutral path, the **Moment** dropdown picks the scripted journey. Each question has a chip that is the way to the results; it gets a short pulse (two pulses, then it stops) so the presenter knows where to click. All other chips lead to "No results found".

| Moment | Query | Journey |
| --- | --- | --- |
| 1 clarifying question = results | `2023/193` | "Could you specify what type of record or document you mean by “2023/193”?" → **Contracts** → 1 result, a PDF named `2023/193`. Purchase Orders, Insurance Claims and Invoices → no results |
| 2 clarifying question = results | `Show me all contracts from last year` | "Which type of contracts do you want to see?" → **Customer** (Supplier, Legal Contracts → no results) → "Which date should I use for “last year”?" → **Signature date** → 5 customer contracts (Start date, Last updated → no results) |

The question wording for moment 2 is a proposal, not from Figma (`NEUTRAL_MOMENTS` in `src/data.js`).

Applied chips can be removed with ×, following the dev notes in Figma:
- removing the last chip returns to the question that chip answered (the other chip stays);
- removing the first chip returns to the main question.

## Figma notes and open points

- "Show all results" will open a dedicated page with a table (dev note): shown here as a toast.
- Filters must not appear while Superhuman search is active (not needed here, there is no filter bar).
- **Needs definition (Figma):** what happens to the remaining chip when the *first* chip is removed from a two-chip state. The prototype drops both and goes back to the main question.
- The Superhuman button shows a dropdown chevron in most frames; its contents are not designed yet, so it does nothing. It shows × only in the first loading state.
- "Open the results in Ask Doxi as context" is left out (context limits in Ask Doxi, to be confirmed with dev).
- The happy path results are the same Invoice mock rows as in the Figma frames. The "Show all results for …" row uses the typed query (Figma still shows the old "all invoices for Nextverse from last year" text).

## Structure

```
src/
  composables/useSearchFlow.js   search state machine (idle / loading / clarify / results / empty)
  components/                    SearchBar, SearchPanel, Chip, ResultRow, ProtoControls
  data.js                        mock results and copy
public/assets/icons/             icons exported from Figma
```
