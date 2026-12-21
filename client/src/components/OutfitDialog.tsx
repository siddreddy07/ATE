import gsap from "gsap"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { prefersReducedMotion } from "@/lib/motion"
import { cardBg } from "@/lib/placeholder"
import type { Item, Outfit } from "@/types"

interface Props {
  outfits: Outfit[]
  newItemId: string
  index: number | null // which outfit was clicked, null = closed
  onClose: () => void
  fallbackWhy: (o: Outfit) => string
}

// Everything inside the dialog. It only exists while the dialog is open, so it starts fresh each time.
function Viewer({ outfits, newItemId, start, fallbackWhy }: { outfits: Outfit[]; newItemId: string; start: number; fallbackWhy: (o: Outfit) => string }) {
  const [current, setCurrent] = useState(start) // outfit on screen
  const [focusId, setFocusId] = useState<string | null>(null) // piece shown big; null = the new piece
  const bigRef = useRef<HTMLDivElement>(null)
  const smallRef = useRef<HTMLUListElement>(null)
  const direction = useRef(1) // 1 = going forward, -1 = going back
  const busy = useRef(false)

  const outfit = outfits[current]
  const pieces = [outfit.top, outfit.bottom, outfit.shoes, outfit.layer].filter((p): p is Item => !!p)
  const big = pieces.find((p) => p.id === focusId) ?? pieces.find((p) => p.id === newItemId) ?? pieces[0]

  // Prev / Next: the big panel wipes away, the outfit changes, then the new one wipes in from the other side.
  function go(to: number) {
    if (busy.current || to < 0 || to >= outfits.length) return
    direction.current = to > current ? 1 : -1
    if (prefersReducedMotion()) {
      setCurrent(to)
      setFocusId(null)
      return
    }
    busy.current = true
    gsap
      .timeline({
        onComplete: () => {
          setCurrent(to)
          setFocusId(null)
        },
      })
      .to(bigRef.current, { clipPath: direction.current > 0 ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)", duration: 0.4, ease: "power3.in" })
      .to(smallRef.current, { opacity: 0, duration: 0.25 }, 0)
  }

  // New outfit on screen: the big panel wipes in, its picture eases down from a slight zoom, the small pieces rise one by one.
  useEffect(() => {
    busy.current = false
    if (prefersReducedMotion()) return
    const big = bigRef.current
    const small = smallRef.current
    if (!big || !small) return
    const from = direction.current > 0 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)"
    const ctx = gsap.context(() => {
      gsap.fromTo(big, { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.65, ease: "power3.out", clearProps: "clipPath" })
      gsap.fromTo(big.querySelector("img"), { scale: 1.18 }, { scale: 1, duration: 1, ease: "power3.out", clearProps: "transform" })
      gsap.set(small, { opacity: 1 })
      gsap.fromTo(small.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, delay: 0.2, ease: "power3.out", clearProps: "opacity,transform" })
    })
    return () => ctx.revert()
  }, [current])

  // Clicking a small piece: it becomes the big picture with a quick pop.
  useEffect(() => {
    if (focusId === null || prefersReducedMotion()) return
    gsap.fromTo(bigRef.current?.querySelector("img") ?? null, { opacity: 0, scale: 0.88 }, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" })
  }, [focusId])

  // Arrow keys also move between outfits.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(current + 1)
      if (e.key === "ArrowLeft") go(current - 1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  return (
    <div className="grid min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-3">
      <h3 className="mono truncate pr-8 text-sm text-ink" title={big.name}>
        {big.name}
      </h3>

      {/* Phones and tablets: big picture on top taking all the height, small pieces below. Desktop: small pieces on the right. */}
      <div className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-3 lg:grid-cols-[minmax(0,1fr)_11rem] lg:grid-rows-1">
        <div ref={bigRef} style={{ backgroundColor: cardBg(big.colour) }} className="relative min-h-0 overflow-hidden rounded-2xl transition-colors duration-300">
          <img src={big.image_url} alt={big.name} className="absolute inset-[8%] size-[84%] object-contain" />
          {big.id === newItemId && <span className="mono absolute top-2 left-2 rounded-full bg-ink px-2.5 text-xs leading-6 text-background">new</span>}
        </div>

        <div className="flex min-h-0 flex-col gap-3">
          <ul ref={smallRef} className="flex flex-wrap content-start gap-2">
            {pieces.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  aria-label={`Show ${p.name}`}
                  aria-pressed={p.id === big.id}
                  onClick={() => setFocusId(p.id)}
                  style={{ backgroundColor: cardBg(p.colour) }}
                  className={`relative block size-[4.5rem] overflow-hidden rounded-xl transition-opacity sm:size-20 ${p.id === big.id ? "ring-2 ring-ink" : "opacity-100 hover:opacity-100"}`}
                >
                  <img src={p.image_url} alt="" className="absolute inset-[10%] size-[80%] object-contain" />
                </button>
              </li>
            ))}
          </ul>
          <p className="mono line-clamp-2 text-sm text-ink lg:mt-auto lg:line-clamp-none">{outfit.why ?? fallbackWhy(outfit)}</p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t pt-3">
        <Button variant="outline" size="sm" disabled={current === 0} onClick={() => go(current - 1)}>
          <ChevronLeft /> Prev
        </Button>
        <p className="mono text-muted-foreground">
          {current + 1} of {outfits.length}
        </p>
        <Button variant="outline" size="sm" disabled={current === outfits.length - 1} onClick={() => go(current + 1)}>
          Next <ChevronRight />
        </Button>
      </div>
    </div>
  )
}

// Clicking the dark backdrop, the cross or pressing Escape closes it.
export function OutfitDialog({ outfits, newItemId, index, onClose, fallbackWhy }: Props) {
  return (
    <Dialog open={index !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent size="wide">
        <DialogTitle className="sr-only">Outfit</DialogTitle>
        <DialogDescription className="sr-only">The new piece and the rest of this outfit. Click a piece to see it larger.</DialogDescription>
        {index !== null && <Viewer outfits={outfits} newItemId={newItemId} start={index} fallbackWhy={fallbackWhy} />}
      </DialogContent>
    </Dialog>
  )
}
