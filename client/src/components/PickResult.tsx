import { useState, type ReactNode } from "react"

import { OutfitDialog } from "@/components/OutfitDialog"
import { OutfitTags } from "@/components/OutfitTags"
import { PickTabs } from "@/components/PickTabs"
import { whyTemplate } from "@/lib/whyTemplate"
import type { Pick } from "@/types"

interface Props {
  picks: Pick[]
  selected: number
  onSelect: (index: number) => void
  headline?: ReactNode // says which piece is chosen, between the picks and its outfits
  notes?: ReactNode // goes after the outfits on phones, under the picks on wide screens
}

// The three ranked picks, the outfits of the chosen one, and the big outfit dialog. Used on Home and Result.
// Phones read top to bottom: choose, see the outfits. Wide screens put the choice and the outfits side by side.
export function PickResult({ picks, selected, onSelect, headline, notes }: Props) {
  const [openOutfit, setOpenOutfit] = useState<number | null>(null)
  const best = picks[selected]

  // With a headline (Result) wide screens use two columns; without one (Home) everything sits in one centred column.
  return (
    <div className={headline ? "grid grid-cols-1 gap-x-12 gap-y-4 lg:grid-cols-[5fr_7fr] lg:content-start lg:gap-y-8" : "mx-auto flex max-w-3xl flex-col gap-6"}>
      <div className="min-w-0 space-y-4 lg:col-start-1 lg:space-y-8">
        <PickTabs picks={picks} selected={selected} onSelect={onSelect} />
        {headline}
      </div>
      <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        {!headline && <h3 className="display mb-4 text-center text-[22px] lg:text-[28px]">With the {best.item.name.toLowerCase()}</h3>}
        <OutfitTags key={best.item._id} outfits={best.outfits} newItemId={best.item._id} fallbackWhy={whyTemplate} onOpen={setOpenOutfit} />
      </div>
      {notes && <div className="lg:col-start-1">{notes}</div>}
      <OutfitDialog outfits={best.outfits} newItemId={best.item._id} index={openOutfit} onClose={() => setOpenOutfit(null)} fallbackWhy={whyTemplate} />
    </div>
  )
}
