import { useState } from "react"

import { ChipGroup } from "@/components/ChipGroup"
import { ItemPhoto } from "@/components/ItemPhoto"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { nameFromTags } from "@/lib/words"
import { OCCASIONS, type Category, type Fit, type Item } from "@/types"

const CATEGORIES: readonly Category[] = ["top", "bottom", "shoes", "layer"]
const COLOURS = ["black", "white", "grey", "navy", "beige", "cream", "brown", "olive", "denim blue", "red", "green"] as const
const FITS: readonly Fit[] = ["slim", "regular", "relaxed", "oversized"]
const FORMALITY = [1, 2, 3, 4, 5] as const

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
      <div className="min-h-0 overflow-y-auto overscroll-contain [scrollbar-width:none]">
        <ChipGroup label="Category" options={CATEGORIES} value={[draft.category]} onChange={([v]) => set("category", v)} />
        <ChipGroup label="Colour" options={COLOURS} value={[draft.colour]} onChange={([v]) => set("colour", v)} />
        <ChipGroup label="Fit" options={FITS} value={[draft.fit]} onChange={([v]) => set("fit", v)} />
        <ChipGroup label="Formality" hint="casual to dressy" options={FORMALITY} value={[draft.formality]} onChange={([v]) => set("formality", v)} />
        <ChipGroup label="Occasions" hint="pick 1 or more" options={OCCASIONS} value={draft.occasions} onChange={(v) => set("occasions", v)} multiple />
      </div>
      <DialogFooter>
        <Button variant="ghost" className="-ml-2 px-3 text-[14px] text-destructive" onClick={() => onDelete(item._id)}>
          Remove photo
        </Button>
        <Button className="px-8" disabled={draft.occasions.length === 0} onClick={() => onSave(draft.source === "user" ? { ...draft, name: nameFromTags(draft) } : draft)}>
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
          {item && <ItemPhoto src={item.image_url} alt="" className="size-12 shrink-0 sm:size-14" />}
          <div className="min-w-0 flex-1">
            <DialogTitle className="display truncate text-[26px]">Edit tags</DialogTitle>
            {item && <p className="mono mt-1 truncate text-muted-foreground" title={item.name}>{item.name}</p>}
          </div>
          <DialogDescription className="sr-only">Set category, colour, fit, formality and occasions.</DialogDescription>
        </DialogHeader>
        {item && <Editor key={item._id} item={item} onSave={onSave} onDelete={onDelete} />}
      </DialogContent>
    </Dialog>
  )
}
