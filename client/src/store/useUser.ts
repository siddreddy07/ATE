import { create } from "zustand"

import { currentUser } from "@/data/user"
import type { Fit, Occasion } from "@/types"

interface UserState {
  user: typeof currentUser | null
  fit: Fit | null
  occasions: Occasion[]
  logIn: () => void
  logOut: () => void
  setFit: (fit: Fit) => void
  toggleOccasion: (occasion: Occasion) => void
}

// A demo account kept in memory. With a backend, logIn and logOut call it and this shape stays.
export const useUser = create<UserState>()((set) => ({
  user: currentUser,
  fit: null,
  occasions: [],
  logIn: () => set({ user: currentUser }),
  logOut: () => set({ user: null, fit: null, occasions: [] }),
  setFit: (fit) => set({ fit }),
  toggleOccasion: (o) => set((s) => ({ occasions: s.occasions.includes(o) ? s.occasions.filter((x) => x !== o) : [...s.occasions, o] })),
}))
