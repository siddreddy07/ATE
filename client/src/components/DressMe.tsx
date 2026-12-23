import { useState } from "react"
import { toast } from "sonner"

import { Look } from "@/components/Look"
import { Button } from "@/components/ui/button"
import { updateItem } from "@/lib/api"
import { dressFor } from "@/lib/mockEngine"
import { cn } from "@/lib/utils"
import { useWardrobe } from "@/store/useWardrobe"
import type { Occasion } from "@/types"

// Only the occasions the catalog can actually dress. Add formal and date here once it has pieces for them.
const CHOICES: { id: Occasion; label: string }[] = [
  { id: "night", label: "Party / night out" },
  { id: "work", label: "Work" },
  { id: "casual", label: "Casual" },
  { id: "weekend", label: "Weekend" },
]

// For someone with too few pieces for outfit counts: one complete look for an occasion, with what to buy marked.
// It never shows "+N", because with two or more pieces missing that number would mislead.
export function DressMe({ say }: { say?: (line: string) => void }) {
  const { sessionId, items, upsertItem } = useWardrobe()
  const [occasion, setOccasion] = useState<Occasion>("night")
  const { look, untagged } = dressFor(items, occasion)
  const label = CHOICES.find((c) => c.id === occasion)!.label.toLowerCase()

  const allow = async () => {
    try {
      for (const item of untagged) upsertItem(await updateItem(sessionId, { ...item, occasions: [...item.occasions, occasion] }))
    } catch {
      toast.error("Couldn't save those tags. Try again.")
    }
  }

  return (
    <div className="space-y-5 text-center">
      <ul aria-label="Where are you going?" className="flex flex-wrap justify-center gap-2">
        {CHOICES.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              aria-pressed={c.id === occasion}
              onClick={() => {
                setOccasion(c.id)
                say?.(`${c.label}. Let me see.`)
              }}
              className={cn("min-h-11 rounded-full px-4 text-[15px] font-bold transition-[rotate,background-color] duration-200", c.id === occasion ? "-rotate-3 bg-brand text-white" : "bg-white/10 hover:bg-white/25")}
            >
              {c.label}
            </button>
          </li>
        ))}
      </ul>

      {look ? (
        <>
          <div key={occasion} className="mx-auto max-w-64 animate-pop sm:max-w-72">
            <Look outfit={look.outfit} newItemId={look.buy.map((b) => b._id)} />
          </div>
          <p className="text-[18px] leading-snug font-bold">
            To buy: {look.buy.map((b) => b.name.toLowerCase()).join(" and ")}.
          </p>
        </>
      ) : untagged.length ? (
        <div className="space-y-3">
          <p className="text-[17px]">
            Would you wear your {untagged.map((i) => i.name.toLowerCase()).join(" and ")} for {label}?
          </p>
          <Button size="lg" variant="brand" onClick={() => void allow()}>
            Yes, dress me
          </Button>
        </div>
      ) : (
        <p className="text-[17px] text-muted-foreground">Nothing in the catalog goes with these for {label} yet. Try another occasion.</p>
      )}
    </div>
  )
}
