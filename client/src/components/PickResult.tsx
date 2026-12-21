import { useState } from "react"

import { OutfitDialog } from "@/components/OutfitDialog"
import { OutfitTags } from "@/components/OutfitTags"
import { PickTabs } from "@/components/PickTabs"
import { whyTemplate } from "@/lib/whyTemplate"
import type { Pick } from "@/types"

interface Props {
  picks: Pick[]
  selected: number
  onSelect: (index: number) => void
}

// The three pick photos, the outfits of the chosen pick, and the big outfit dialog. Used on Home and Result.
export function PickResult({ picks, selected, onSelect }: Props) {
  const [openOutfit, setOpenOutfit] = useState<number | null>(null)
  const best = picks[selected]

  return (
    <div className="space-y-6">
      <PickTabs picks={picks} selected={selected} onSelect={onSelect} />
      <OutfitTags key={best.item.id} outfits={best.outfits} newItemId={best.item.id} fallbackWhy={whyTemplate} onOpen={setOpenOutfit} />
      <OutfitDialog
        outfits={best.outfits}
        newItemId={best.item.id}
        index={openOutfit}
        onClose={() => setOpenOutfit(null)}
        fallbackWhy={whyTemplate}
      />
    </div>
  )
}
