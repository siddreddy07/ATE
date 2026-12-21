import { DAY_PARTS, suitsDayPart, type DayPartId } from "@/lib/dayParts"
import type { Outfit } from "@/types"

export interface Slot {
  partId: DayPartId
  outfits: Outfit[] // a few outfits for this part of the day
}

export interface Day {
  date: Date
  slots: Slot[] // for each part of the day that has something suitable
}

// Spreads the outfits over the coming days: up to a few for each part of the day.
// The outfit worn least so far is picked first, so the days don't repeat until every outfit has had a turn,
// and a day never uses the same outfit twice if there is another choice.
const PER_PART = 3

export function planDays(outfits: Outfit[], days = 7): Day[] {
  const timesUsed = new Map<string, number>()
  const used = (o: Outfit) => timesUsed.get(o.combo_key) ?? 0

  return Array.from({ length: days }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() + i)

    const wornToday = new Set<string>()
    const slots: Slot[] = []
    for (const part of DAY_PARTS) {
      const suitable = outfits.filter((o) => suitsDayPart(o, part.id))
      const chosen: Outfit[] = []
      while (chosen.length < Math.min(PER_PART, suitable.length)) {
        const notChosen = suitable.filter((o) => !chosen.includes(o))
        const fresh = notChosen.filter((o) => !wornToday.has(o.combo_key))
        const choices = fresh.length > 0 ? fresh : notChosen
        const pick = choices.reduce((best, o) => (used(o) < used(best) ? o : best))
        timesUsed.set(pick.combo_key, used(pick) + 1)
        wornToday.add(pick.combo_key)
        chosen.push(pick)
      }
      if (chosen.length > 0) slots.push({ partId: part.id, outfits: chosen })
    }
    return { date, slots }
  })
}
