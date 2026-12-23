import { BlocksAvatar } from "@winkfold/avatars/blocks"
import { Camera, Check, X } from "lucide-react"
import { useRef, useState } from "react"
import { useNavigate } from "react-router"
import { toast } from "sonner"

import { Garment } from "@/components/Garment"
import { TagEditorDialog } from "@/components/TagEditorDialog"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { deleteItem, updateItem, uploadItem } from "@/lib/api"
import { MAX_ITEMS, useWardrobe } from "@/store/useWardrobe"
import { cn } from "@/lib/utils"
import type { Item } from "@/types"

const MAX_BYTES = 5 * 1024 * 1024
const NEEDS = [
  { category: "top", label: "A top" },
  { category: "bottom", label: "A bottom" },
  { category: "shoes", label: "Shoes (optional)" },
]

// One place on the rail: the hook goes over the bar and whatever is on it swings from there.
function Hanger({ children, swing }: { children: React.ReactNode; swing?: boolean }) {
  return (
    <div className={cn("flex origin-top flex-col items-center", swing && "animate-swing")}>
      <svg aria-hidden viewBox="0 0 80 34" className="h-6 w-full max-w-16 fill-none stroke-neutral-400" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M36 9c0-4 2-6 5-6s5 2 5 5c0 4-6 4-6 9v2L75 30c2 1 1 3-1 3H6c-2 0-3-2-1-3L40 19" />
      </svg>
      {children}
    </div>
  )
}

export function AddClothesDrawer() {
  const navigate = useNavigate()
  const fileRef = useRef<HTMLInputElement>(null)
  const { sessionId, items, addOpen, setAddOpen, upsertItem, removeItem } = useWardrobe()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [uploading, setUploading] = useState(0)
  const [dragging, setDragging] = useState(false)


  const editing = items.find((i) => i._id === editingId) ?? null
  const full = items.length + uploading >= MAX_ITEMS
  // One piece is enough to get dressed for an occasion; a week of outfits needs a top and a bottom.
  const ready = items.length > 0
  const pair = items.some((i) => i.category === "top") && items.some((i) => i.category === "bottom")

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
        setEditingId(item._id) // manual tagging for now; AI pre-fill comes in a later phase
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

  const hello = !items.length ? "Show me anything. Even one piece." : pair ? "That's enough. Go find it." : "I can dress that. More pieces, more outfits."
  // One rail of four, and a second once the first fills up.
  const places = items.length + uploading >= 4 ? MAX_ITEMS : 4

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
      <DrawerContent className="mx-auto max-w-md">
        <DrawerHeader className="gap-1 px-4 pt-1 pb-3 text-left">
          <div className="mb-1 flex items-center gap-2">
            <BlocksAvatar name="Snap" avatar="blocks/bright-eyed" size={36} shape="auto" motion="auto" interactive title="Snap" className="size-9 shrink-0" />
            <p aria-live="polite" className="relative rounded-xl bg-white px-3 py-1.5 text-[13px] leading-snug font-bold text-black">
              <span aria-hidden className="absolute top-1/2 -left-1 size-2 -translate-y-1/2 rotate-45 bg-white" />
              {uploading ? "Got it, hanging it up." : hello}
            </p>
          </div>
          <DrawerTitle className="display text-left text-[24px]">Your clothes</DrawerTitle>
          <DrawerDescription className="text-left text-[13px] text-muted-foreground">A top and a bottom is enough to start. Photos are deleted after 24 hours.</DrawerDescription>
          <ul className="mt-2 flex flex-wrap items-center gap-1.5">
            {NEEDS.map((n) => {
              const has = items.some((i) => i.category === n.category)
              return (
                <li key={n.category} className={cn("flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-bold transition-colors duration-200", has ? "bg-brand text-white" : "bg-white/10 text-muted-foreground")}>
                  {has && <Check className="size-3" strokeWidth={3.5} aria-hidden />}
                  {n.label}
                  <span className="sr-only">{has ? "added" : "not added yet"}</span>
                </li>
              )
            })}
            <li className="ml-auto text-[13px] font-bold tabular-nums">
              {items.length}/{MAX_ITEMS}
            </li>
          </ul>
        </DrawerHeader>

        {/* The closet. Photos can be dropped anywhere on it. */}
        <div
          className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-1 transition-colors duration-150", dragging && "bg-brand/20")}
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            void onFiles(e.dataTransfer.files)
          }}
        >
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => void onFiles(e.target.files)} />
          <ul className="grid grid-cols-4 gap-y-3">
            {Array.from({ length: places }, (_, i) => {
              const item = items[i]
              const loading = !item && i < items.length + uploading
              const next = !full && i === items.length + uploading
              return (
                // The top border of every place joins up into the rail.
                <li key={item?._id ?? i} className="relative min-w-0 border-t-4 border-neutral-500 px-1">
                  <div className="-mt-1.5">
                    <Hanger swing={!!item}>
                      {item ? (
                        <>
                          <button type="button" aria-label={`Edit ${item.name}`} onClick={() => setEditingId(item._id)} className="block aspect-square w-full max-w-20 p-0.5 transition-transform duration-200 hover:-rotate-3">
                            <Garment src={item.image_url} alt={item.name} />
                          </button>
                          <span className="block w-full truncate text-center text-[11px] font-bold" title={item.name}>
                            {item.name}
                          </span>
                        </>
                      ) : next ? (
                        <button
                          type="button"
                          onClick={() => fileRef.current?.click()}
                          className="mt-1 flex aspect-square w-full max-w-18 -rotate-6 flex-col items-center justify-center rounded-full bg-brand text-[10px] leading-tight font-bold text-white uppercase transition-transform duration-200 hover:scale-105 hover:rotate-3 active:scale-95"
                        >
                          <Camera className="size-5" strokeWidth={2.25} aria-hidden />
                          Add photo
                        </button>
                      ) : (
                        <span aria-label={loading ? "Uploading" : undefined} className={cn("mt-1 block aspect-square w-full max-w-18 rounded-full", loading && "animate-pulse bg-white/15")} />
                      )}
                    </Hanger>
                  </div>
                  {item && (
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => void remove(item._id)}
                      className="absolute top-4 right-0 grid size-6 place-items-center rounded-full bg-white text-black transition-colors after:absolute after:-inset-2 hover:bg-brand hover:text-white"
                    >
                      <X className="size-3.5" strokeWidth={3} aria-hidden />
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <DrawerFooter className="grid grid-cols-2 gap-2">
          <Button size="lg" variant="brand" className="h-11 text-[14px]" disabled={!ready} onClick={() => go("/result")}>
            Find my missing piece
          </Button>
          <Button size="lg" variant="outline" className="h-11 text-[14px]" disabled={!pair} onClick={() => go("/staples")}>
            All staples
          </Button>
        </DrawerFooter>

        <TagEditorDialog item={editing} onSave={save} onDelete={remove} onClose={() => setEditingId(null)} />
      </DrawerContent>
    </Drawer>
  )
}
