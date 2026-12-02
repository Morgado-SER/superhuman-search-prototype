# Superhuman Search Prototype

Clickable prototype of the Doxis webCube **Superhuman search** journey, built from the Figma flow
"New superhuman search results approach" (WebCube Mockups 14.5).

**Live prototype:** https://morgado-ser.github.io/superhuman-search-prototype/

**Stack:** Vue 3 (`<script setup>`) + Vite. Font: Figtree.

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
| Happy | Loading → "Search results (12)" |
| Neutral | Loading → "Which invoice type are you looking for?" → pick a chip → results, or "No … found" and ask again → dead end if the last chip also fails |
| Bad | Loading → "No results found" |

On the Neutral path, the **Outcome** dropdown decides which chip returns results
(only Supplier, only Customer, both, neither).

## Design decisions

- "Open the results in Ask Doxi as context" is **left out** for now (context limits in Ask Doxi, to be confirmed with dev).
- Copy is taken verbatim from Figma, including "Please select try again." on the dead end.

- The home dashboard behind the overlay is built in HTML/CSS from the Figma frame (header, tabs, widgets), static with no actions. It is responsive: 3 columns above 1100px (Figma sizes at 1440), 2 columns up to 1100px, 1 column up to 720px.

## Structure

```
src/
  composables/useSearchFlow.js   search state machine (idle / loading / clarify / results / empty)
  components/                    AppHeader, Dashboard, Widget (static home page behind the overlay),
                                 SearchBar, SearchPanel, Chip, ResultRow, ProtoControls
  data.js                        mock results and copy
public/assets/                   icons exported from Figma
```
