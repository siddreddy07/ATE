import { useState } from "react"

import { ChipGroup } from "@/components/ChipGroup"
import { ItemPhoto } from "@/components/ItemPhoto"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Category, Fit, Item } from "@/types"

const CATEGORIES: readonly Category[] = ["top", "bottom", "shoes", "layer"]
const COLOURS = ["black", "white", "grey", "navy", "beige", "cream", "brown", "olive", "denim blue", "red", "green"] as const
const FITS: readonly Fit[] = ["slim", "regular", "relaxed", "oversized"]
const FORMALITY = [1, 2, 3, 4, 5] as const
const OCCASIONS = ["casual", "work", "weekend", "formal", "date"] as const

interface Props {
  item: Item | null // null = closed
  onSave: (item: Item) => void
  onDelete: (id: string) => void
  onClose: () => void
}

function Editor({ item, onSave, onDelete }: Omit<Props, "onClose"> & { item: Item }) {
  const [draft, setDraft] = useState(item)
  const set = <K extends keyof Item>(key: K, v: Item[K]) => setDraft((d) => ({ ...d, [key]: v }))

  return (
    <>
      <div className="min-h-0 overflow-y-auto [scrollbar-width:none]">
        <ChipGroup label="Category" options={CATEGORIES} value={[draft.category]} onChange={([v]) => set("category", v)} />
        <ChipGroup label="Colour" options={COLOURS} value={[draft.colour]} onChange={([v]) => set("colour", v)} />
        <ChipGroup label="Fit" options={FITS} value={[draft.fit]} onChange={([v]) => set("fit", v)} />
        <ChipGroup label="Formality" hint="casual to dressy" options={FORMALITY} value={[draft.formality]} onChange={([v]) => set("formality", v)} />
        <ChipGroup label="Occasions" hint="pick 1 or more" options={OCCASIONS} value={draft.occasions} onChange={(v) => set("occasions", v)} multiple />
      </div>
      <DialogFooter>
        <Button variant="ghost" className="-ml-2 h-8 px-2.5 text-xs whitespace-nowrap text-destructive sm:h-9 sm:px-3 sm:text-[13px]" onClick={() => onDelete(item.id)}>
          Remove photo
        </Button>
        <Button className="h-8 px-5 text-xs whitespace-nowrap sm:h-9 sm:text-[13px]" disabled={draft.occasions.length === 0} onClick={() => onSave(draft)}>
          Save
        </Button>
      </DialogFooter>
    </>
  )
}

export function TagEditorDialog({ item, onSave, onDelete, onClose }: Props) {
  return (
    <Dialog open={item !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader className="min-w-0 flex-row items-center gap-2.5 pr-8 sm:gap-3">
          {item && <ItemPhoto src={item.image_url} alt="" colour={item.colour} className="size-10 shrink-0 rounded-xl sm:size-12" />}
          <div className="min-w-0 flex-1">
            <DialogTitle className="truncate text-xl leading-none uppercase sm:text-[22px]">Edit tags</DialogTitle>
            {item && <p className="mono mt-1 truncate text-muted-foreground" title={item.name}>{item.name}</p>}
          </div>
          <DialogDescription className="sr-only">Set category, colour, fit, formality and occasions.</DialogDescription>
        </DialogHeader>
        {item && <Editor key={item.id} item={item} onSave={onSave} onDelete={onDelete} />}
      </DialogContent>
    </Dialog>
  )
}
