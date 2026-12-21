# Staple frontend plan

Source: `../project.md` (flow, API, engine rules). Scope: `client/` only. Keep the code plain: small components, no clever abstractions.

## Where we are
- Stack: Vite, React 19, TypeScript, Tailwind 4, shadcn (`base-nova`, Base UI), zustand, axios, react-router, gsap.
- The UI runs with no backend. `src/lib/api.ts` switches to an in-browser mock when `VITE_API_URL` is not set.
- Design: flat charcoal page, soft pastel garment cards, Inter Tight + Geist Mono, no gradients, no braces labels, no dark hero. The logo is a placeholder, to be designed later.

## Pages
- `/` Home: headline, circular gallery of the sample wardrobe, a sample result, the wardrobe row, how it works.
- `/result` Result: the headline ("Buy the X. N new outfits."), the top-3 picks as photo tabs, the outfit cards, and the same wardrobe gallery. "Add or edit clothes" opens the same drawer as everywhere else.
- `/staples` All staples (`AllStaplesPage`): a plan for the coming 7 days. A day strip across the top (Today, Tue Dec 22, ...) picks the day; the day shows up to 3 outfits for each of Morning, Evening and Night, each part under its coloured icon (sun, sunset, moon, no text). Outfits sit side by side: a swipeable row on phones, 2 to 3 across on tablets and desktop depending on width. Parts with nothing suitable are left out. Clicking an outfit opens the viewer for that part's outfits. No gallery on this page, by request, and nothing else is shown at once.
  - `src/lib/dayPlan.ts` (`planDays`, `PER_PART = 3`) spreads the outfits over the days: the outfit worn least so far is picked first, so days don't repeat until every outfit has had a turn, and a day never repeats an outfit if there is another choice.
  - `src/lib/dayParts.ts` decides which part of the day suits an outfit from the occasions its pieces share ("casual" suits morning and evening; work: morning; weekend and formal: evening; date and night: night).
  - With a missing category, catalog pieces stand in for the outfits (kept inside the engine's `allOutfitsFor`).
  - The plan is made in the browser from the outfit list. If the server should own it later, return `Day[]` from `GET /api/outfits` instead; the page only reads `slots`.
- `/stylist`, `/credits`: stubs (phase F6).
- Add clothes is a drawer (not a page). Its two buttons are "Find my staple" (`/result`) and "All staples" (`/staples`); both work as soon as there is one photo, and there are no "you are missing a top" notices. Tags are edited in a dialog.
- Clicking an outfit card opens the outfit viewer dialog (`OutfitDialog`): the piece name at the top, one big picture, the outfit's other pieces as small clickable squares (click one to see it big), the why line, and Prev / Next (also the arrow keys). Next / Prev wipe the big panel away and wipe the new outfit in. Clicking the dark backdrop, the cross or Escape closes it. On phones and tablets the big picture takes the full height with the small pieces below it; on desktop they sit on the right.

## How the result works today (no backend)
1. The user adds photos in the drawer. Each upload becomes an `Item` with default tags (`mockUpload`). The user fixes the tags in the tag dialog.
2. "Find my one buy" goes to `/result`. Any add, edit or remove clears `result` in the store, and the page asks for a new one.
3. `recommend(sessionId, items)` calls `mockRecommend(items)`, which calls `recommendFor(items)` in `src/lib/mockEngine.ts`. That file is a small copy of the engine rules in project.md:
   - an outfit is top + bottom + shoes, with an optional layer;
   - colour (at most one loud colour), formality (highest minus lowest is 1 or less), occasion (all pieces share one), fit table;
   - the count is the number of distinct top + bottom + shoes outfits a catalog piece makes possible. Layers never multiply it;
   - pieces you already own (same category, colour, fit) are skipped. Ties: more occasions, then neutral colour.
4. The catalog the mock picks from is `src/data/catalog.ts`.
5. The screen only shows what comes back. The number is `pick.adds`; the client never counts.

## What happens with different wardrobes
| Wardrobe | Result |
| --- | --- |
| Nothing | Empty state with an "Add clothes" button |
| Only some of top / bottom / shoes (say one shirt) | No banner. The engine suggests pieces for the missing categories (a bottom and shoes for a shirt), best one per gap first. Other gaps are filled with catalog pieces, shown as "suggested" on the outfit cards |
| All three present | Top 3 catalog pieces by outfits added, not one fixed item |
| Many pieces of one kind | More combinations, so bigger counts |
| Nothing adds an outfit | "No piece adds new outfits yet" |

The three sample picks on Home (loafers, overshirt, trousers) are static JSON in `src/data/fixtures.ts`. They only exist so the first screen appears with no server.

## When the backend exists
- Set `VITE_API_URL`. `api.ts` then calls the real server and ignores the mock. Nothing else in the UI changes.
- `POST /api/recommend { session_id }` returns the same `Recommendation` shape in `src/types.ts` (`picks` with `adds` and `outfits`). The server already holds the session's items, so the client sends no items.
- The real engine (pure TypeScript with tests) replaces `mockEngine.ts` and `catalog.ts`. Delete both then, and the `items` argument of `recommend()`.
- `GET /api/outfits?session_id=` returns every outfit for the session (same `Outfit` shape, with `occasions`), replacing `mockAllOutfits`.
- Uploads go to `POST /items`, which stores the photo and returns tags from the AI step (or defaults if there is no key). Tag edits use `PATCH /items/:id`, removes use `DELETE /items/:id`.
- The "why" line per outfit comes from the server. Until then `whyTemplate` builds one from the tags.
- The sample JSON on Home gets generated by a script from the real engine, so it matches.
- The server wakes on page load (`pingServer`). Slow responses show the loading state, failures show the error state with Retry.

## Phases
- F1 to F5: foundation, shared blocks, Home, add and tag, Result. Done.
- Simplify pass: removed the pinned scroll section, magnetic buttons, clothes-rail tilt, scroll reveals and the route fade. One shared `PickResult` serves Home and Result. GSAP is only in the add-photo pop and the outfit viewer.
- F6: Stylist (approve or reject combinations) and Credits pages.
- F7: wire to the real server (the list above).

## Rules
- Run lint and build after each change. Don't say something works unless it was run.
- No new dependency without a one-line reason.
- The footer credit includes the builder name. No login, cart or payments. Images only from free or open sources.
- Keep the dev server on port 5173 running.

## Handoff for the next session (read this first)
**Status:** F1 to F5 are done and checked in a browser. Lint and build pass. The app works end to end with no backend: add photos, tag them, "Find my one buy", Result page, outfit viewer.

**Run it:** `cd client && npm install && npm run dev` (port 5173, leave it running). `npm run lint` and `npm run build` before saying anything works.

**Repo:** the root `.gitignore` tracks only `client/` and `server/` (no `node_modules`, `dist`, `.env`). `project.md`, `design.md` and `references/` are ignored on purpose. `server/` is empty.

**Where things are**
- `src/pages`: `HomePage`, `ResultPage`, `AllStaplesPage`, `StylistPage` (stub), `CreditsPage` (stub).
- `src/components`: `WardrobeGallery` (wraps the WebGL `CircularGallery`, which is third-party code, don't tidy it), `PickResult` (pick photos + outfit cards + viewer, used by Home and Result), `PickTabs`, `OutfitTags`, `OutfitDialog`, `AddClothesDrawer`, `TagEditorDialog`, `ClosetRail`, `HowItWorks`, `ResultHeadline`.
- `src/lib`: `api.ts` (real or mock calls), `mockApi.ts`, `mockEngine.ts` (stand-in engine), `placeholder.ts` (stand-in garment pictures and card colours), `whyTemplate.ts`.
- `src/store/useWardrobe.ts`: items (max 8), result, session id, drawer open state. Add, edit or remove clears `result`.
- `src/data`: `fixtures.ts` (sample wardrobe and the static sample result), `catalog.ts` (pieces the mock can suggest).

**Next phase, F6: Stylist and Credits**
1. `/stylist`: list combinations from the current result, with approve and reject. A rejected combination is stored by `combo_key` and never shows again (mock: keep it in the store and filter in `mockEngine`; real: `rejected_combos` table).
2. `/credits`: the image credits page. The footer already links to it. Credits must name the source of every image used.
3. Fill the empty `StylistPage` and `CreditsPage` with the same section style as Result (`SectionLabel`, `Container`).

**Then F7 and the backend** (see "When the backend exists" above): set `VITE_API_URL`, build the server phases from `project.md` (engine with tests, then Supabase and API, then AI tagging), then delete `mockEngine.ts`, `catalog.ts` and the `items` argument of `recommend()`.

**Known gaps**
- Uploads get default tags (top, black, regular) until the user edits them. AI tagging comes with the backend.
- The sample garments are drawn placeholders, not photos. Real images must come from free or open sources and be credited.
- The logo is a placeholder. The user will design it later, so leave it.
- Standing user preferences: no gradients or neon, no beige or cream, no white page, no braces labels, never bring back the dark loafers hero, keep motion small and only where it helps, use shadcn components for everything, keep the code plain and short.
