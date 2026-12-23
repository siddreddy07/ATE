import { Garment } from "@/components/Garment"
import { newOutfits } from "@/lib/words"
import type { Pick } from "@/types"

interface Props {
  picks: Pick[]
  selected: number
  onSelect: (index: number) => void
}

const TILT = ["-rotate-6", "rotate-3", "-rotate-3"]

// The picks, ranked. The chosen piece steps forward and its number turns red.
export function PickTabs({ picks, selected, onSelect }: Props) {
  return (
    <ul className="grid grid-cols-3 gap-2 lg:gap-10">
      {picks.map((p, i) => {
        const on = i === selected
        return (
          <li key={p.item._id}>
            <button type="button" aria-pressed={on} onClick={() => onSelect(i)} className="group flex h-full w-full flex-col items-center text-center">
              <span className={`block h-20 w-full transition-[transform,opacity] duration-200 ease-out sm:h-32 ${on ? "scale-105" : `scale-90 opacity-45 group-hover:opacity-100 ${TILT[i]}`}`}>
                <Garment src={p.item.image_url} />
              </span>
              <span className={`display mt-1 text-[34px] tabular-nums sm:text-[56px] ${on ? "text-brand" : ""}`}>+{p.adds}</span>
              <span className="text-[12px] leading-none font-semibold text-muted-foreground">{newOutfits(p.adds)}</span>
              <span className="mt-1 text-[13px] leading-tight font-bold sm:text-[16px]">{p.item.name}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
