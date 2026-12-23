// A small in-browser stand-in for the server's outfit engine (rules from project.md).
// It is only used while there is no backend. Once the server exists, /api/recommend does this job
// and this file is deleted. The counts it returns are real counts of the clothes you gave it.
import { catalog } from "@/data/catalog"
import type { Category, Item, Occasion, Outfit, Pick, Recommendation } from "@/types"

const NEUTRALS = ["black", "white", "grey", "navy", "beige", "cream", "brown", "olive", "denim blue"]
// Colours that count as one family, so two of them together are not "two loud colours". The engine owns this, never the AI.
// A starting table to tune: keep it short and only group colours that really sit together.
const COLOUR_FAMILIES: string[][] = [
  ["red", "maroon", "burgundy", "rust"],
  ["blue", "light blue", "teal"],
  ["green", "forest", "mint"],
  ["yellow", "mustard", "gold"],
  ["pink", "coral", "salmon"],
  ["purple", "lavender"],
]
const familyOf = (colour: string) => COLOUR_FAMILIES.find((f) => f.includes(colour))?.[0] ?? colour
const FIT_ORDER = ["slim", "regular", "relaxed", "oversized"] // fit rules live here so they are easy to tune
const REQUIRED: Category[] = ["top", "bottom", "shoes"]

// Is this set of pieces a good outfit?
function isGoodOutfit(pieces: Item[]): boolean {
  // Colour: at most one loud (non-neutral) colour family.
  const loud = pieces.map((p) => p.colour).filter((c) => !NEUTRALS.includes(c))
  if (new Set(loud.map(familyOf)).size > 1) return false

  // Formality: highest minus lowest is 1 or less.
  const levels = pieces.map((p) => p.formality)
  if (Math.max(...levels) - Math.min(...levels) > 1) return false

  // Occasion: every piece shares at least one.
  const shared = pieces[0].occasions.filter((o) => pieces.every((p) => p.occasions.includes(o)))
  return shared.length > 0
}

// Fit rules for a layer on top of a top and bottom.
function layerFits(top: Item, bottom: Item, layer: Item): boolean {
  const rank = (i: Item) => FIT_ORDER.indexOf(i.fit)
  if (rank(layer) < rank(top)) return false // a layer is never slimmer than the top
  if (top.fit === "slim" && bottom.fit === "slim" && layer.fit === "oversized") return false
  return true
}

const ofCategory = (items: Item[], c: Category) => items.filter((i) => i.category === c)

// Every good top + bottom + shoes outfit (a layer is added for display only, so it never changes the count).
function allOutfits(items: Item[]): Outfit[] {
  const outfits: Outfit[] = []
  for (const top of ofCategory(items, "top"))
    for (const bottom of ofCategory(items, "bottom"))
      for (const shoes of ofCategory(items, "shoes")) {
        if (!isGoodOutfit([top, bottom, shoes])) continue
        const layer = ofCategory(items, "layer").find((l) => isGoodOutfit([top, bottom, shoes, l]) && layerFits(top, bottom, l))
        const combo_key = [top, bottom, shoes].map((i) => i._id).sort().join("|")
        const occasions = top.occasions.filter((o) => bottom.occasions.includes(o) && shoes.occasions.includes(o))
        outfits.push({ combo_key, top, bottom, shoes, layer, occasions })
      }
  return outfits
}

// Only complete top + bottom + shoes outfits are counted, and only from real pieces: nothing stands in for a missing category.
// One missing category: recommend pieces for it (no shoes yet means shoes come first, since they complete the outfit).
// Two or more missing: no counts are invented, the result just names what to add first.
export function recommendFor(wardrobe: Item[]): Recommendation {
  const gaps = REQUIRED.filter((c) => ofCategory(wardrobe, c).length === 0)
  if (gaps.length > 1) return { picks: [], missing: gaps }

  const suggestable = catalog.filter((c) => REQUIRED.includes(c.category)) // layers are never recommended here

  const picks: Pick[] = []
  for (const candidate of suggestable) {
    // Skip pieces the user effectively owns.
    if (wardrobe.some((w) => w.category === candidate.category && w.colour === candidate.colour && w.fit === candidate.fit)) continue
    if (gaps.length === 1 && candidate.category !== gaps[0]) continue

    // Distinct outfits (by item ids) that use this piece with the user's own clothes.
    const outfits = allOutfits([...wardrobe, candidate]).filter((o) => [o.top, o.bottom, o.shoes].some((p) => p._id === candidate._id))
    if (outfits.length > 0) picks.push({ item: candidate, adds: outfits.length, outfits: outfits.slice(0, 3) })
  }

  // Most outfits first. Ties: more occasions covered, then a neutral colour.
  const occasionsOf = (p: Pick) => new Set(p.outfits.flatMap((o) => o.top.occasions)).size
  const neutral = (p: Pick) => (NEUTRALS.includes(p.item.colour) ? 1 : 0)
  picks.sort((a, b) => b.adds - a.adds || occasionsOf(b) - occasionsOf(a) || neutral(b) - neutral(a))

  return { picks: picks.slice(0, 3) }
}

// Every outfit the user's own pieces can make. No stand-ins: a wardrobe missing a category makes none.
export function allOutfitsFor(wardrobe: Item[]): Outfit[] {
  return allOutfits(wardrobe)
}

// One complete look for an occasion, for a wardrobe too thin to count outfits (project.md, "Missing categories").
// It keeps one owned piece per category the user has and fills the rest from the catalog, which the screen marks as "to buy".
// `untagged` lists owned pieces that would be used if the user says they suit the occasion.
export function dressFor(wardrobe: Item[], occasion: Occasion): { look: { outfit: Outfit; buy: Item[] } | null; untagged: Item[] } {
  const combos = (pool: (c: Category) => Item[]) => REQUIRED.reduce<Item[][]>((sets, c) => sets.flatMap((set) => pool(c).map((i) => [...set, i])), [[]])
  const has = (c: Category) => ofCategory(wardrobe, c).length > 0
  const suits = (i: Item) => i.occasions.includes(occasion)
  const find = (ownSuits: (i: Item) => boolean) =>
    combos((c) => (has(c) ? ofCategory(wardrobe, c).filter(ownSuits) : ofCategory(catalog, c).filter(suits))).find((set) =>
      isGoodOutfit(set.map((i) => (i.source === "catalog" ? i : { ...i, occasions: [occasion] })))
    )

  const set = find(suits)
  if (set) {
    const [top, bottom, shoes] = set
    const combo_key = set.map((i) => i._id).sort().join("|")
    return { look: { outfit: { combo_key, top, bottom, shoes, occasions: [occasion] }, buy: set.filter((i) => i.source === "catalog") }, untagged: [] }
  }
  const possible = find(() => true)
  return { look: null, untagged: possible?.filter((i) => i.source !== "catalog" && !suits(i)) ?? [] }
}
