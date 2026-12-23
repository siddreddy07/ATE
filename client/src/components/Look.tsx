import { Garment } from "@/components/Garment"
import type { Item, Outfit } from "@/types"

// One outfit laid out like a flat lay: pieces overlap on the bare page, no card or grid.
// A layer never counts towards "adds N", so it is left to the big viewer.
export function Look({ outfit, newItemId }: { outfit: Outfit; newItemId?: string | string[] }) {
  const piece = (item: Item, spot: string) => (
    <span className={`absolute block ${spot}`}>
      <Garment src={item.image_url} alt={item.name} />
      {[newItemId].flat().includes(item._id) && <span className="absolute top-1 right-0 rotate-12 rounded-full bg-brand px-3 py-1 text-[12px] font-bold text-white">new</span>}
    </span>
  )
  return (
    <span className="relative block aspect-[4/5] w-full transition-transform duration-200 ease-out group-hover:-rotate-2">
      {piece(outfit.top, "top-0 left-0 h-[58%] w-[68%] -rotate-6")}
      {piece(outfit.bottom, "top-[14%] right-0 h-[78%] w-[52%] rotate-6")}
      {piece(outfit.shoes, "bottom-0 left-0 z-10 h-[36%] w-[62%] -rotate-3")}
    </span>
  )
}
