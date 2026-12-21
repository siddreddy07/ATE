import { useState } from "react"

import { ItemPhoto } from "@/components/ItemPhoto"
import type { Item } from "@/types"

// The sample wardrobe as a row of pieces. Click one to see its details; only one is open at a time.
export function ClosetRail({ items }: { items: Item[] }) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <ul className="-mx-4 flex gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-6 lg:overflow-visible lg:px-0">
      {items.map((item) => (
        <li key={item.id} className="w-[40vw] shrink-0 lg:w-auto">
          <button
            type="button"
            aria-expanded={openId === item.id}
            onClick={() => setOpenId(openId === item.id ? null : item.id)}
            className="block w-full text-left"
          >
            <ItemPhoto src={item.image_url} alt={item.name} colour={item.colour} ratio="portrait" />
            <p className="mono mt-2 text-ink">
              {item.name}
              <span className="block text-muted-foreground">
                {item.colour}, {item.fit}
              </span>
            </p>
          </button>
          {openId === item.id && (
            <p className="mono pt-2 text-ink">
              Formality {item.formality} of 5
              <span className="block text-muted-foreground">{item.occasions.join(", ")}</span>
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}
