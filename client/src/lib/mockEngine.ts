// A small in-browser stand-in for the server's outfit engine (rules from project.md).
// It is only used while there is no backend. Once the server exists, /api/recommend does this job
// and this file is deleted. The counts it returns are real counts of the clothes you gave it.
import { catalog } from "@/data/catalog"
import type { Category, Item, Outfit, Pick, Recommendation } from "@/types"

const NEUTRALS = ["black", "white", "grey", "navy", "beige", "cream", "brown", "olive", "denim blue"]
const FIT_ORDER = ["slim", "regular", "relaxed", "oversized"] // fit rules live here so they are easy to tune
const REQUIRED: Category[] = ["top", "bottom", "shoes"]

// Is this set of pieces a good outfit?
function isGoodOutfit(pieces: Item[]): boolean {
  // Colour: at most one loud (non-neutral) colour, unless two are the same colour.
  const loud = pieces.map((p) => p.colour).filter((c) => !NEUTRALS.includes(c))
  if (new Set(loud).size > 1) return false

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
        const combo_key = [top, bottom, shoes].map((i) => i.id).sort().join("|")
        const occasions = top.occasions.filter((o) => bottom.occasions.includes(o) && shoes.occasions.includes(o))
        outfits.push({ combo_key, top, bottom, shoes, layer, occasions })
      }
  return outfits
}

export function recommendFor(wardrobe: Item[]): Recommendation {
  // Categories the user has nothing in. We suggest pieces for these, and fill the other gaps with catalog pieces.
  const gaps = REQUIRED.filter((c) => ofCategory(wardrobe, c).length === 0)
  const suggestable = catalog.filter((c) => REQUIRED.includes(c.category)) // layers never add outfits

  const picks: Pick[] = []
  for (const candidate of suggestable) {
    // Skip pieces the user effectively owns.
    if (wardrobe.some((w) => w.category === candidate.category && w.colour === candidate.colour && w.fit === candidate.fit)) continue
    // With gaps, only suggest pieces for the gaps. A top-only wardrobe gets bottoms and shoes.
    if (gaps.length > 0 && !gaps.includes(candidate.category)) continue

    // The pool: what the user owns, this piece, and catalog pieces standing in for any other gap.
    const standIns = suggestable.filter((c) => gaps.includes(c.category) && c.category !== candidate.category)
    const outfits = allOutfits([...wardrobe, candidate, ...standIns]).filter((o) => [o.top, o.bottom, o.shoes].some((p) => p.id === candidate.id))
    if (outfits.length > 0) picks.push({ item: candidate, adds: outfits.length, outfits: outfits.slice(0, 3) })
  }

  // Most outfits first. Ties: more occasions covered, then a neutral colour.
  const occasionsOf = (p: Pick) => new Set(p.outfits.flatMap((o) => o.top.occasions)).size
  const neutral = (p: Pick) => (NEUTRALS.includes(p.item.colour) ? 1 : 0)
  picks.sort((a, b) => b.adds - a.adds || occasionsOf(b) - occasionsOf(a) || neutral(b) - neutral(a))

  // With several gaps, show the best piece for each gap first (say a bottom and shoes for a top-only wardrobe), then the next best.
  const bestPerGap = gaps.map((g) => picks.find((p) => p.item.category === g)).filter((p): p is Pick => !!p)
  const chosen = gaps.length > 1 ? [...bestPerGap, ...picks.filter((p) => !bestPerGap.includes(p))].slice(0, 3) : picks.slice(0, 3)

  return { picks: chosen }
}

// Every outfit the user's pieces can make. If a category is missing, catalog pieces stand in for it so there is still something to see.
export function allOutfitsFor(wardrobe: Item[]): Outfit[] {
  const gaps = REQUIRED.filter((c) => ofCategory(wardrobe, c).length === 0)
  const standIns = catalog.filter((c) => gaps.includes(c.category))
  return allOutfits([...wardrobe, ...standIns])
}
