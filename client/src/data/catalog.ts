// The pieces we can suggest buying. Later these live in the database (source = "catalog").
import { placeholderImage } from "@/lib/placeholder"
import type { Category, Fit, Item, Occasion } from "@/types"

function piece(id: string, name: string, category: Category, colour: string, fit: Fit, formality: Item["formality"], occasions: Occasion[]): Item {
  return { id, source: "catalog", name, category, colour, fit, formality, occasions, image_url: placeholderImage(category, colour) }
}

export const catalog: Item[] = [
  piece("c1", "Brown leather loafers", "shoes", "brown", "regular", 3, ["casual", "work"]),
  piece("c2", "Black leather boots", "shoes", "black", "regular", 3, ["casual", "work", "night"]),
  piece("c3", "Grey trainers", "shoes", "grey", "regular", 2, ["casual", "weekend"]),
  piece("c4", "Beige trousers", "bottom", "beige", "regular", 3, ["casual", "work"]),
  piece("c5", "Black jeans", "bottom", "black", "slim", 2, ["casual", "weekend", "night"]),
  piece("c6", "Olive chinos", "bottom", "olive", "regular", 3, ["casual", "work"]),
  piece("c7", "White oxford shirt", "top", "white", "regular", 3, ["casual", "work"]),
  piece("c8", "Black tee", "top", "black", "regular", 2, ["casual", "weekend", "night"]),
  piece("c9", "Navy knit polo", "top", "navy", "slim", 3, ["casual", "work"]),
  piece("c10", "Olive overshirt", "layer", "olive", "relaxed", 2, ["casual", "weekend"]),
]
