import { newOutfits } from "@/lib/words"
import type { Pick } from "@/types"

// "Buy the olive chinos. +4 new outfits." kept short so the outfits under it are still on screen. The number is the engine's value.
export function ResultHeadline({ pick }: { pick: Pick }) {
  return (
    <div>
      <h1 className="display text-[clamp(32px,9vw,48px)] lg:text-[clamp(48px,4.6vw,72px)]">Buy the {pick.item.name}.</h1>
      <p className="mt-1 flex items-baseline gap-2">
        <span className="display text-[44px] text-brand tabular-nums lg:text-[96px]">+{pick.adds}</span>
        <span className="display text-[22px] lg:text-[34px]">{newOutfits(pick.adds)}.</span>
      </p>
    </div>
  )
}
