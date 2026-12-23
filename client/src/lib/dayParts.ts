import { Moon, Sun, Sunset } from "lucide-react"

import type { Outfit } from "@/types"

// Which part of the day an outfit suits, from the occasions its pieces share. "casual" suits any part of the day.
export const DAY_PARTS = [
  { id: "morning", label: "Morning", icon: Sun, occasions: ["work", "casual"] },
  { id: "evening", label: "Evening", icon: Sunset, occasions: ["weekend", "formal", "casual"] },
  { id: "night", label: "Night", icon: Moon, occasions: ["date", "night"] },
] as const

export type DayPartId = (typeof DAY_PARTS)[number]["id"]

export function suitsDayPart(outfit: Outfit, partId: DayPartId): boolean {
  const part = DAY_PARTS.find((p) => p.id === partId)
  const occasions = outfit.occasions ?? outfit.top.occasions
  return !!part && occasions.some((o) => (part.occasions as readonly string[]).includes(o))
}
