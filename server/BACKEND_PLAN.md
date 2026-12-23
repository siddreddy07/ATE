# ATE backend plan

The server keeps the user's clothes, decides which outfits work, and tells the app which new piece to buy.

Full product rules: `../project.md`. The app's types: `../client/src/types.ts`. Scope: `server/` only. Keep it simple: small files, plain JavaScript.

## Where we are
- Works: the server starts, connects to MongoDB and answers `GET /api/health`.
- Written but not used yet: the database models (User, Session, Item, RejectedCombo) and a shopping search service (`services/productSearch.service.js`).
- Not built: everything else. The other routes answer "Not built yet".

Run it: `npm run dev` (port 8080). MongoDB must be running. Settings and keys go in `.env`; `.env.example` lists them.

## Decide first
| Question | Today | Suggestion |
| --- | --- | --- |
| Who owns an item? | The item model has `userId`; the app only sends `session_id` | Store `session_id` on the item. There is no login. |
| Where does the session id come from? | The app makes a random one; the session model expects a database id | Use the app's id as the session's `_id`. |
| How long is data kept? | Sessions 30 days; `project.md` says 24 hours | 24 hours for the user's items and photos. |
| Where do uploaded photos go? | Nowhere yet. `project.md` says Supabase, but we use MongoDB | A private folder on the server for the demo. |
| Is a rejected outfit hidden for everyone? | Not decided | For everyone, protected by `STYLIST_KEY`. |

## Data
Every record uses `_id`, in the database and in the app.

**Item**
| Field | Allowed |
| --- | --- |
| `_id` | set by the database |
| `source` | `catalog` (can be bought), `sample` (demo wardrobe), `user` (uploaded) |
| `name` | text |
| `category` | `top`, `bottom`, `shoes`, `layer` |
| `colour` | lowercase text |
| `fit` | `slim`, `regular`, `relaxed`, `oversized` |
| `formality` | 1 (very casual) to 5 (very formal) |
| `occasions` | any of `casual`, `work`, `weekend`, `formal`, `date`, `night` |
| `image_url` | where the photo is |
| `purchase_url` | optional, only for a real product (to add to the model) |

**Outfit**: `combo_key` (the item `_id`s sorted and joined with `|`), `top`, `bottom`, `shoes`, optional `layer`, `why`, `occasions`.

**Pick** (a piece to buy): `item`, `adds` (how many new outfits), `outfits` (up to 3 examples).

**Recommendation**: `picks` (top 3), `missing` (categories to add first).

## Routes
| Route | The app sends | The server returns |
| --- | --- | --- |
| `GET /api/health` | nothing | `{ ok: true }` |
| `GET /api/items` | `?session_id=` | the user's items |
| `POST /api/items` | photo and `session_id` (form fields `photo`, `session_id`) | the new item with its tags |
| `PATCH /api/items/:_id` | `session_id` and the changed fields | the updated item |
| `DELETE /api/items/:_id` | `?session_id=` | nothing |
| `POST /api/recommend` | `{ session_id }` | a recommendation |
| `GET /api/outfits` | `?session_id=` | every outfit from the user's items |
| `POST /api/dress-me` | `{ session_id, occasion }` | one outfit and the pieces to buy |
| `POST /api/combos/reject` | `combo_key` and the stylist key | nothing |

`GET /api/outfits` and `POST /api/dress-me` have no route file yet. The app does not call `dress-me` or `GET /api/items` yet.

Every item route checks that the item belongs to the session. Check every input with `zod`.

## Outfit rules
No AI here. The same clothes always give the same answer. The app already does this in `client/src/lib/mockEngine.ts`: copy its behaviour.

**An outfit works when**
- it has a top, a bottom and shoes (a layer is optional)
- there is at most one bright colour family. Black, white, grey, navy, beige, cream, brown, olive and denim blue go with anything
- formality differs by 1 at most
- all pieces share at least one occasion
- a layer is not slimmer than the top, and not oversized over a slim top and bottom
- it has not been rejected

**Picking what to buy**
- `adds` counts only outfits that use the new piece with the user's own clothes. A layer never adds to the count, and layers are not picked.
- Do not suggest a piece the user already has (same category, colour and fit).
- One of top, bottom or shoes missing: suggest only that. Two or more missing: no picks and no numbers; return `missing`.
- Most outfits first, then most occasions, then neutral colours.

**Dress me**: for two or more missing categories. Use the user's pieces where possible, take the rest from the catalog, show no number. If nothing works, say why.

## AI (only two jobs)
1. Read a photo and fill in the tags. If it fails or there is no key, the user fills them in.
2. Write one short "why it works" line per outfit (under 15 words). If it fails, use a standard sentence.

AI never decides whether an outfit works and never produces a number.

## Build order
1. **Outfit rules** in `src/engine/`, with tests first: empty wardrobe, missing category, formality clash, two bright colours, duplicate item, rejected outfit, tied picks.
2. **Starting data**: a script that loads about 60 catalog items and 6 sample items. Start from the photos in `client/public/garments`. Record every photo's source and licence.
3. **Items routes**, with the session check.
4. **Recommend, outfits and dress-me** routes.
5. **Photo upload**: images only, 5 MB at most, resize to about 1024px, remove location data.
6. **AI** tags and "why" lines.
7. **Reject route**, limits on uploads and AI calls, delete old items and photos.
8. **Connect the app**: set `VITE_API_URL=http://localhost:8080/api`, send the form field and routes above, keep the session id in `sessionStorage`, then delete the app's stand-in files (`mockApi.ts`, `mockEngine.ts`, `catalog.ts`).

Also test: week planning, dress-me, catalog entries, one session cannot see another's items, and AI failing.

## Rules
- Run it before saying it works. Small commits.
- No new package without a one-line reason.
- Keys only in `.env`, never committed.
- Ask before deploying or creating anything outside this computer.
