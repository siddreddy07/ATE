// Mirrors the data model in project.md. Swap for shared/ zod types once they exist.
export type Category = "top" | "bottom" | "shoes" | "layer"
export type Fit = "slim" | "regular" | "relaxed" | "oversized"
// One controlled list of occasions, used by tagging, manual editing, catalog items and outfit matching.
export const OCCASIONS = ["casual", "work", "weekend", "formal", "date", "night"] as const
export type Occasion = (typeof OCCASIONS)[number]

export type Source = "catalog" | "sample" | "user"

export interface Item {
  _id: string
  source: Source
  name: string
  category: Category
  colour: string
  fit: Fit
  formality: 1 | 2 | 3 | 4 | 5
  occasions: Occasion[]
  image_url: string
}

export interface Outfit {
  combo_key: string
  top: Item
  bottom: Item
  shoes: Item
  layer?: Item
  why?: string
  occasions?: string[] // occasions all the pieces share, set by the engine
}

export interface Pick {
  item: Item
  adds: number // exact count from the engine; never computed in the client
  outfits: Outfit[]
}

export interface Recommendation {
  picks: Pick[] // top 3 pieces to buy; never layers
  /** Required categories the wardrobe lacks when there are too many gaps to count real outfits. Then picks is empty. */
  missing?: Category[]
}
