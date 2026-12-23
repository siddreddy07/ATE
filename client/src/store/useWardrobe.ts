import { create } from "zustand"

import type { Item, Recommendation } from "@/types"

export const MAX_ITEMS = 8

interface WardrobeState {
  sessionId: string
  items: Item[]
  result: Recommendation | null
  addOpen: boolean
  setAddOpen: (open: boolean) => void
  setItems: (items: Item[]) => void
  upsertItem: (item: Item) => void
  removeItem: (id: string) => void
  setResult: (result: Recommendation | null) => void
}

// Nothing is written to localStorage: the session id lives in memory for the life of the page.
try {
  localStorage.removeItem("staple") // clears the id an earlier version saved
} catch {
  /* storage unavailable */
}

export const useWardrobe = create<WardrobeState>()((set) => ({
  sessionId: String(Math.random()).slice(2),
  items: [],
  result: null,
  addOpen: false,
  setAddOpen: (addOpen) => set({ addOpen }),
  setItems: (items) => set({ items }),
  upsertItem: (item) =>
    set((s) =>
      s.items.some((i) => i._id === item._id)
        ? { items: s.items.map((i) => (i._id === item._id ? item : i)), result: null }
        : { items: [...s.items, item], result: null }
    ),
  removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i._id !== id), result: null })),
  setResult: (result) => set({ result }),
}))
