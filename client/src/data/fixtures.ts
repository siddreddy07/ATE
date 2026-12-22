// Hand-written stand-in for the engine-generated sample result. Same shape as types.ts.
import { recommendFor } from "@/lib/mockEngine"
import { placeholderImage } from "@/lib/placeholder"
import type { Category, Fit, Item, Occasion, Recommendation } from "@/types"

const mk = (
  id: string,
  source: Item["source"],
  name: string,
  category: Category,
  colour: string,
  fit: Fit,
  formality: Item["formality"],
  occasions: Occasion[]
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

// The sample result comes from the real engine, so "adds N outfits" is always the engine's own count.
export const sampleRecommendation: Recommendation = recommendFor(sampleWardrobe)
