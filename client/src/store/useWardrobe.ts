import { create } from "zustand"
import { persist } from "zustand/middleware"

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

export const useWardrobe = create<WardrobeState>()(
  persist(
    (set) => ({
      sessionId: crypto.randomUUID(),
      items: [],
      result: null,
      addOpen: false,
      setAddOpen: (addOpen) => set({ addOpen }),
      setItems: (items) => set({ items }),
      upsertItem: (item) =>
        set((s) =>
          s.items.some((i) => i.id === item.id)
            ? { items: s.items.map((i) => (i.id === item.id ? item : i)), result: null }
            : { items: [...s.items, item], result: null }
        ),
      removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id), result: null })),
      setResult: (result) => set({ result }),
    }),
    {
      name: "staple",
      partialize: (s) => ({ sessionId: s.sessionId }), // items live on the server for 24h
    }
  )
)
