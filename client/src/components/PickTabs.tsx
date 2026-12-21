import { ItemPhoto } from "@/components/ItemPhoto"
import type { Pick } from "@/types"

interface Props {
  picks: Pick[]
  selected: number
  onSelect: (index: number) => void
}

// The picks as image-only tabs: just the garments. The chosen one is ringed, the others dimmed.
// Names and counts live in the accessible label, not on screen.
export function PickTabs({ picks, selected, onSelect }: Props) {
  return (
    <ul className="flex gap-3 lg:gap-4">
      {picks.map((p, i) => (
        <li key={p.item.id}>
          <button
            type="button"
            aria-pressed={i === selected}
            aria-label={`${p.item.name}, ${p.adds} outfits`}
            onClick={() => onSelect(i)}
            className={`block rounded-[22px] outline-offset-4 transition-opacity duration-300 ${i === selected ? "opacity-100" : "opacity-45 hover:opacity-100"}`}
          >
            <ItemPhoto
              src={p.item.image_url}
              alt=""
              colour={p.item.colour}
              className={`size-24 transition-shadow duration-300 sm:size-28 lg:size-36 ${i === selected ? "ring-2 ring-ink ring-offset-4 ring-offset-background" : ""}`}
            />
          </button>
        </li>
      ))}
    </ul>
  )
}
