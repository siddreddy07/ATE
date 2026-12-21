// Hand-written stand-in for the engine-generated sample result. Same shape as types.ts.
import { placeholderImage } from "@/lib/placeholder"
import type { Category, Fit, Item, Outfit, Pick, Recommendation } from "@/types"

const mk = (
  id: string,
  source: Item["source"],
  name: string,
  category: Category,
  colour: string,
  fit: Fit,
  formality: Item["formality"],
  occasions: string[]
): Item => ({
  id,
  source,
  name,
  category,
  colour,
  fit,
  formality,
  occasions,
  image_url: placeholderImage(category, colour),
})

export const sampleWardrobe: Item[] = [
  mk("s1", "sample", "White tee", "top", "white", "regular", 2, ["casual", "weekend"]),
  mk("s2", "sample", "Navy polo", "top", "navy", "slim", 3, ["casual", "work"]),
  mk("s3", "sample", "Dark jeans", "bottom", "denim blue", "slim", 2, ["casual", "weekend"]),
  mk("s4", "sample", "Grey chinos", "bottom", "grey", "regular", 3, ["casual", "work"]),
  mk("s5", "sample", "White sneakers", "shoes", "white", "regular", 2, ["casual", "weekend", "work"]),
  mk("s6", "sample", "Black bomber", "layer", "black", "regular", 2, ["casual", "weekend"]),
]

const [tee, polo, jeans, chinos, sneakers, bomber] = sampleWardrobe

const loafers = mk("c1", "catalog", "Brown leather loafers", "shoes", "brown", "regular", 3, ["casual", "work"])
const overshirt = mk("c2", "catalog", "Olive overshirt", "layer", "olive", "relaxed", 2, ["casual", "weekend"])
const trousers = mk("c3", "catalog", "Beige trousers", "bottom", "beige", "regular", 3, ["casual", "work"])

const outfit = (top: Item, bottom: Item, shoes: Item, layer?: Item, why?: string): Outfit => ({
  combo_key: [top, bottom, shoes, layer].filter(Boolean).map((i) => i!.id).sort().join("|"),
  top,
  bottom,
  shoes,
  layer,
  why,
})

const pick = (item: Item, outfits: Outfit[], adds: number): Pick => ({ item, adds, outfits })

export const sampleRecommendation: Recommendation = {
  picks: [
    pick(
      loafers,
      [
        outfit(tee, chinos, loafers, undefined, "Clean neutrals, one step dressier."),
        outfit(polo, chinos, loafers, bomber, "Navy and grey keep it quiet and sharp."),
        outfit(polo, jeans, loafers),
      ],
      6
    ),
    pick(overshirt, [outfit(tee, jeans, sneakers, overshirt)], 4),
    pick(trousers, [outfit(polo, trousers, sneakers)], 3),
  ],
}
