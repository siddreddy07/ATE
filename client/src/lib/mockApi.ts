// Used while there is no backend (no VITE_API_URL). Same signatures as the real calls in api.ts.
import { allOutfitsFor, recommendFor } from "@/lib/mockEngine"
import type { Item, Outfit, Recommendation } from "@/types"

const wait = (ms = 400) => new Promise((r) => setTimeout(r, ms))

export async function mockUpload(file: File): Promise<Item> {
  await wait()
  return {
    id: crypto.randomUUID(),
    source: "user",
    name: file.name.replace(/\.[^.]+$/, "") || "My item",
    category: "top",
    colour: "black",
    fit: "regular",
    formality: 3,
    occasions: ["casual"],
    image_url: URL.createObjectURL(file),
  }
}

export async function mockRecommend(items: Item[]): Promise<Recommendation> {
  await wait(900)
  return recommendFor(items)
}

export async function mockAllOutfits(items: Item[]): Promise<Outfit[]> {
  await wait(600)
  return allOutfitsFor(items)
}
