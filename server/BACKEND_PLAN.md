# Staple backend plan

Source: `../project.md` (API, engine rules, data model). Scope: `server/` only. Keep the code plain: small files, no clever abstractions.

## Where we are
Done and checked by running it (server started, curl calls made):
- Express 5 server in plain JavaScript (ES modules), started with `npm start` or `npm run dev` (restarts on file changes).
- Runs on port **8080** (`PORT` env var overrides).
- Connects to local **MongoDB** with mongoose before it starts listening. If Mongo is down, it prints the error and exits.
- CORS allows only the client at `http://localhost:5173`.
- All API routes are mounted under `/api`. Only the health check works; the rest answer `501 Not built yet`.
- Four Mongoose models exist (User, Session, Item, RejectedCombo) but nothing uses them yet.

Not done: no real route logic, no validation, no engine, no seed script, no AI, no upload handling, no tests.

## Files
```
server/
  package.json
  src/
    server.js             app setup: cors, json, /api routes, connectDB, listen
    config/db.js          connectDB() using mongoose
    models/
      item.model.js          Item schema + model
      rejectedCombo.model.js RejectedCombo schema + model
      user.model.js          User schema + model
      session.model.js       Session schema + model (TTL expiry)
    services/
      productSearch.service.js  shopping search with in-memory cache and a daily call cap
    routes/
      index.js            mounts the routes below, plus GET /health
      items.js            POST /, PATCH /:id, DELETE /:id  (501 for now)
      recommend.js        POST /                           (501 for now)
      combos.js           POST /reject                     (501 for now)
```
File naming: models are `name.model.js`. Each model file holds its schema and the model built from it.

## Config
| Env var | Default | Use |
| --- | --- | --- |
| `PORT` | `8080` | server port |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/staple` | database |
| `BRIGHTDATA_API_KEY` | none | key for the product search (Bright Data SERP API, Google Shopping). Put it in `.env` yourself |
| `BRIGHTDATA_SERP_ZONE` | none | name of your Bright Data SERP API zone |
| `BRIGHTDATA_COUNTRY` | `in` | country the product search runs from (India only for now) |
| `SEARCH_DAILY_LIMIT` | `100` | most real search API calls per day |
| `SEARCH_CACHE_DAYS` | `7` | how long a cached search is reused |
| `SEARCH_RESULTS_PER_CALL` | `20` | products asked for per call |

`npm start` and `npm run dev` read `.env` if it exists (`--env-file-if-exists`). `.env.example` lists the variables. When secrets arrive (`STYLIST_KEY`, AI key), add a `.env.example` and never commit `.env`.

## Routes today
| Method and path | Status |
| --- | --- |
| `GET /api/health` | works, returns `{ ok: true }` |
| `POST /api/items` | 501, will take a photo and return tags |
| `PATCH /api/items/:id` | 501, will edit tags |
| `DELETE /api/items/:id` | 501, will remove an item |
| `POST /api/recommend` | 501, will return top 3 picks with outfits |
| `POST /api/combos/reject` | 501, will be protected by `STYLIST_KEY` |

## Models
**Schema** is the blueprint (fields and rules). **Model** is built from it and is what routes call (`Item.find()`, `Item.create()`).

- `User` (collection `users`): all optional, only if the user provides them: `name`, `gender` (M, F), `preferredFit`, `usualOccasions`, `favouriteColours`, `avoidColours`, plus timestamps. Owns the items.
- `Session` (collection `sessions`): `userId` (refs `User`, indexed), default MongoDB `_id`, which the browser keeps as its session id. `expiresAt` (TTL index, 30 days from creation, MongoDB deletes the session after it) plus timestamps. Expiry removes only the session; the user and their items stay.
- `Item` (collection `items`): `source` (catalog, sample, user), `userId` (indexed, refs `User`, user items only), `name`, `category` (top, bottom, shoes, layer), `colour`, `fit` (slim, regular, relaxed, oversized), `formality` (1 to 5), `occasions` (array), `image_url`.
- `RejectedCombo` (collection `rejectedcombos`): `combo_key`, unique (sorted item ids joined with `|`).
- Both use `timestamps: true`, so `createdAt` and `updatedAt` are added automatically.

## Differences from project.md
- **Mongo, not Supabase.** project.md says Supabase (Postgres + Storage, SQL migrations, RLS). We chose local MongoDB with Mongoose, so there are no migrations and no service role key. The image storage question is open (see below).
- **`_id`, not `id`.** Mongo documents have `_id`. The client uses `id` and `combo_key` built from ids, so the API must return `id` (map `_id` to `id`).
- **`createdAt`, not `created_at`.** Nothing reads it yet.
- Packages installed but not used yet: `zod` (input validation), `ai` (Vercel AI SDK, tagging and "why" lines).

## Next steps (in order)
1. **Outfit engine** in `src/engine/`: pure functions, no AI, no database, with Vitest tests first (empty wardrobe, missing category, formality clash, two loud colours, duplicate item, rejected combo, tie order). Same rules as project.md and the client's `mockEngine.ts`.
   - Also build in the fixes from `client/FRONTEND_PLAN.md`: a missing category gets a small set of suggested pieces paired one to one (a shoe is not reused under a second bottom), and shown outfits do not repeat a single piece when there is another choice.
2. **Seed script**: about 60 catalog items and 6 sample items into `items`, with credited free-licence images (`seed/CREDITS.md`).
3. **Items routes**: zod validation, the session check on every read, edit and delete (the browser sends its session id, the server looks up the session and uses its `userId`), then `GET /api/outfits?session_id=` (the client plan expects it).
4. **`POST /api/recommend`**: reads the session's items plus the catalog, runs the engine, returns the `Recommendation` shape from the client's `src/types.ts` (`picks` with `adds` and `outfits`). The number is the engine's count, never a model's.
5. **Combos reject**: `STYLIST_KEY` check, store in `RejectedCombo`, engine skips rejected keys.
6. **Upload**: images only, max 5 MB, resize to about 1024px, strip EXIF. Needs a decision on where photos live now that Supabase Storage is out (local disk for the demo, or a bucket later).
7. **AI**: tagging a photo into the zod schema (manual defaults if it fails or there is no key), and one "why" line per outfit cached by `combo_key`. Check the provider's current docs before choosing a model.
8. **Limits and cleanup**: rate limit uploads and AI calls per IP, a daily AI cap from an env var, delete user items and photos after 24 hours (a Mongo TTL index on `createdAt` can do the items; photos need a job).
9. **Wire the client**: set `VITE_API_URL=http://localhost:8080/api`, then delete the client's `mockEngine.ts`, `catalog.ts` and the `items` argument of `recommend()`.

## Rules
- Run it before saying it works. Small commits, one concern each.
- No new dependency without a one-line reason.
- Validate every input with zod. Secrets only in `.env`.
- If a rule in project.md produces silly outfits, show examples and propose a change. Don't change it silently.
