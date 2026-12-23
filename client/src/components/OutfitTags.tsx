import { Look } from "@/components/Look"
import type { Outfit } from "@/types"

interface Props {
  outfits: Outfit[]
  newItemId: string
  fallbackWhy: (o: Outfit) => string
  onOpen: (index: number) => void
}

// The outfits that prove a pick: each with one line on why it works. Click one to open it big.
export function OutfitTags({ outfits, newItemId, fallbackWhy, onOpen }: Props) {
  return (
    <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 lg:gap-6">
      {outfits.map((o, i) => (
        <li key={o.combo_key} className="w-[56%] shrink-0 snap-center first:ml-[22%] last:mr-[22%] sm:w-52 sm:first:ml-0 sm:last:mr-0 xl:w-56">
          <button type="button" aria-label={`Open outfit ${i + 1}`} onClick={() => onOpen(i)} className="group block w-full">
            <Look outfit={o} newItemId={newItemId} />
            <span className="mt-2 block text-center text-[14px] leading-snug text-muted-foreground">{o.why ?? fallbackWhy(o)}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}
