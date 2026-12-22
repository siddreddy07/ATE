import gsap from "gsap"
import { Plus, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router"
import { toast } from "sonner"

import { ItemTile } from "@/components/ItemTile"
import { TagEditorDialog } from "@/components/TagEditorDialog"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { deleteItem, updateItem, uploadItem } from "@/lib/api"
import { prefersReducedMotion } from "@/lib/motion"
import { MAX_ITEMS, useWardrobe } from "@/store/useWardrobe"
import type { Item } from "@/types"

const MAX_BYTES = 5 * 1024 * 1024

export function AddClothesDrawer() {
  const navigate = useNavigate()
  const fileRef = useRef<HTMLInputElement>(null)
  const { sessionId, items, addOpen, setAddOpen, upsertItem, removeItem } = useWardrobe()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [uploading, setUploading] = useState(0)

  const listRef = useRef<HTMLUListElement>(null)
  const prevCount = useRef(items.length)

  // Pop the newest tile in (index 0 is the "Add photo" tile).
  useEffect(() => {
    if (items.length > prevCount.current && listRef.current && !prefersReducedMotion()) {
      const tile = listRef.current.children[items.length]
      if (tile) gsap.from(tile, { scale: 0.7, opacity: 0, duration: 0.45, ease: "back.out(2)", clearProps: "transform,opacity" })
    }
    prevCount.current = items.length
  }, [items.length])

  const editing = items.find((i) => i.id === editingId) ?? null
  const full = items.length + uploading >= MAX_ITEMS
  // A top and a bottom are enough to start; shoes can be the first thing ATE recommends.
  const ready = items.some((i) => i.category === "top") && items.some((i) => i.category === "bottom")

  const onFiles = async (files: FileList | null) => {
    if (!files) return
    const room = MAX_ITEMS - items.length - uploading
    const picked = Array.from(files).slice(0, room)
    if (files.length > room) toast.error(`Only ${MAX_ITEMS} photos fit. Extra ones were skipped.`)

    for (const file of picked) {
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} isn't an image.`)
        continue
      }
      if (file.size > MAX_BYTES) {
        toast.error(`${file.name} is over 5 MB.`)
        continue
      }
      setUploading((n) => n + 1)
      try {
        const item = await uploadItem(sessionId, file)
        upsertItem(item)
        setEditingId(item.id) // manual tagging for now; AI pre-fill comes in a later phase
      } catch {
        toast.error(`Couldn't upload ${file.name}. Try again.`)
      } finally {
        setUploading((n) => n - 1)
      }
    }
    if (fileRef.current) fileRef.current.value = ""
  }

  const save = async (item: Item) => {
    try {
      upsertItem(await updateItem(sessionId, item))
      setEditingId(null)
    } catch {
      toast.error("Couldn't save those tags. Try again.")
    }
  }

  // Close the drawer and open a page.
  const go = (path: string) => {
    setAddOpen(false)
    navigate(path)
  }

  const remove = async (id: string) => {
    try {
      await deleteItem(sessionId, id)
      removeItem(id)
      setEditingId(null)
    } catch {
      toast.error("Couldn't remove that photo. Try again.")
    }
  }

  return (
    <Drawer open={addOpen} onOpenChange={setAddOpen} showSwipeHandle>
      <DrawerContent className="mx-auto max-w-lg lg:max-w-2xl">
        <DrawerHeader className="gap-1.5 px-4 pt-1 pb-3 text-left">
          <div className="flex items-start justify-between gap-3">
            <DrawerTitle className="text-left text-[19px] leading-[1.1] uppercase sm:text-[24px]">What clothes do you already own?</DrawerTitle>
            <p className="mono shrink-0 rounded-full border border-ink/40 px-2.5 py-1 leading-none tabular-nums" aria-live="polite">
              {items.length}/{MAX_ITEMS}
            </p>
          </div>
          <DrawerDescription className="mono text-left text-[12px] leading-snug text-muted-foreground sm:text-[13px]">
            A top and a bottom is enough to start. Photos are deleted after 24 hours.
          </DrawerDescription>
        </DrawerHeader>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 pb-4">
          <ul ref={listRef} className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            <li className="min-w-0">
              <button
                type="button"
                disabled={full}
                onClick={() => fileRef.current?.click()}
                className="flex aspect-square w-full flex-col items-center justify-center gap-1 rounded-[20px] border-2 border-dashed border-ink/40 bg-surface text-body font-medium text-ink disabled:opacity-50"
              >
                <Plus className="size-6" aria-hidden />
                Add photo
              </button>
              <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => void onFiles(e.target.files)} />
            </li>
            {items.map((item) => (
              <li key={item.id} className="relative min-w-0">
                <ItemTile item={item} onClick={() => setEditingId(item.id)} />
                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => void remove(item.id)}
                  className="absolute top-1.5 right-1.5 grid size-7 place-items-center rounded-full bg-black/70 text-white transition-colors hover:bg-black focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </li>
            ))}
            {Array.from({ length: uploading }).map((_, i) => (
              <li key={`up-${i}`} className="aspect-square animate-pulse rounded-lg bg-muted" aria-label="Uploading" />
            ))}
          </ul>
        </div>

        <DrawerFooter className="grid grid-cols-2 gap-3">
          <Button size="lg" variant="brand" disabled={!ready} onClick={() => go("/result")}>
            Find my missing piece
          </Button>
          <Button size="lg" variant="outline" disabled={!ready} onClick={() => go("/staples")}>
            All staples
          </Button>
        </DrawerFooter>

        <TagEditorDialog item={editing} onSave={save} onDelete={remove} onClose={() => setEditingId(null)} />
      </DrawerContent>
    </Drawer>
  )
}
