import { ItemTile } from "@/components/ItemTile"
import type { Item } from "@/types"

// A wardrobe as a row of pieces: swipes on phones, six across on desktop.
export function ClosetRail({ items }: { items: Item[] }) {
  return (
    <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
      {items.map((item) => (
        <li key={item._id} className="odd:-rotate-2 even:rotate-2 w-[38vw] max-w-52 shrink-0 snap-start lg:w-auto lg:max-w-none">
          <ItemTile item={item} />
        </li>
      ))}
    </ul>
  )
}
