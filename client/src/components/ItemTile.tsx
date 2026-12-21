import { ItemPhoto } from "@/components/ItemPhoto"
import type { Item } from "@/types"

interface Props {
  item: Item
  onClick?: () => void
  captions?: boolean
}

// Product-card style: photo, then two lines of mono caption.
export function ItemTile({ item, onClick, captions = true }: Props) {
  const body = (
    <>
      <ItemPhoto src={item.image_url} alt={item.name} colour={item.colour} />
      {captions && (
        <p className="mono mt-1.5 min-w-0 text-ink">
          <span className="block truncate" title={item.name}>
            {item.name}
          </span>
          <span className="block truncate text-muted-foreground">
            {item.colour}, {item.fit}
          </span>
        </p>
      )}
    </>
  )
  return onClick ? (
    <button type="button" onClick={onClick} className="block min-h-11 w-full text-left" aria-label={`Edit ${item.name}`}>
      {body}
    </button>
  ) : (
    <div>{body}</div>
  )
}
