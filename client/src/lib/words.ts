import type { Item } from "@/types"

export const newOutfits = (n: number) => (n === 1 ? "new outfit" : "new outfits")

// An upload is named from its tags ("Navy top"), never from the file name.
const NOUN = { top: "top", bottom: "trousers", shoes: "shoes", layer: "layer" } as const
export const nameFromTags = ({ colour, category }: Pick<Item, "colour" | "category">) => `${colour[0].toUpperCase()}${colour.slice(1)} ${NOUN[category]}`
