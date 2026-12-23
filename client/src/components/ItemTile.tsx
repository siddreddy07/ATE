import { ItemPhoto } from "@/components/ItemPhoto"
import type { Item } from "@/types"

interface Props {
  item: Item
  onClick?: () => void
}

// The piece, then its name and two main tags.
export function ItemTile({ item, onClick }: Props) {
  const body = (
    <>
      <ItemPhoto src={item.image_url} alt={item.name} ratio="portrait" className="transition-transform duration-200 ease-out group-hover:-rotate-3" />
      <p className="mt-2 min-w-0 text-center text-[14px] leading-snug">
        <span className="block truncate font-bold" title={item.name}>
          {item.name}
        </span>
        <span className="block truncate text-muted-foreground">
          {item.colour}, {item.fit}
        </span>
      </p>
    </>
  )
  return onClick ? (
    <button type="button" onClick={onClick} className="group block w-full" aria-label={`Edit ${item.name}`}>
      {body}
    </button>
  ) : (
    <div className="group">{body}</div>
  )
}
