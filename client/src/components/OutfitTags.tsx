import { Skeleton } from "@/components/ui/skeleton"
import { cardBg } from "@/lib/placeholder"
import type { Item, Outfit } from "@/types"

interface Props {
  outfits: Outfit[]
  newItemId: string
  fallbackWhy: (o: Outfit) => string
  onOpen: (index: number) => void
}

// One garment square inside an outfit card.
function Cell({ item, label, newItemId }: { item?: Item; label: string; newItemId: string }) {
  if (!item) {
    return <div className="mono grid aspect-square place-items-center rounded-xl border border-dashed border-ink/25 text-[10px] text-ink/40">no layer</div>
  }
  const isNew = item.id === newItemId
  return (
    <div style={{ backgroundColor: cardBg(item.colour) }} className={`relative aspect-square overflow-hidden rounded-xl ${isNew ? "ring-2 ring-ink" : ""}`}>
      <img src={item.image_url} alt={item.name} className="absolute inset-[12%] size-[76%] object-contain" />
      <span className={`mono absolute top-1 left-1 rounded-full px-1.5 text-[10px] leading-4 ${isNew ? "bg-ink text-background" : "bg-white text-black"}`}>
        {isNew ? "new" : item.source === "catalog" ? "suggested" : label}
      </span>
    </div>
  )
}

// Each outfit is a small card: a 2x2 grid of pieces and one line on why it works. Click one to open it big.
export function OutfitTags({ outfits, newItemId, fallbackWhy, onOpen }: Props) {
  return (
    <div className="-mx-4 flex scroll-px-4 snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
      {outfits.map((o, i) => (
        <button
          key={o.combo_key}
          type="button"
          aria-label={`Open outfit ${i + 1}`}
          onClick={() => onOpen(i)}
          className="w-[46%] shrink-0 snap-start rounded-2xl border-2 border-ink bg-panel p-2 text-left sm:w-[34%] lg:w-auto"
        >
          <div className="grid grid-cols-2 gap-1.5">
            <Cell item={o.top} label="top" newItemId={newItemId} />
            <Cell item={o.bottom} label="bottom" newItemId={newItemId} />
            <Cell item={o.shoes} label="shoes" newItemId={newItemId} />
            <Cell item={o.layer} label="layer" newItemId={newItemId} />
          </div>
          <p className="mono mt-2 line-clamp-2 text-xs text-ink">{o.why ?? fallbackWhy(o) ?? <Skeleton className="h-3 w-3/4" />}</p>
        </button>
      ))}
    </div>
  )
}
