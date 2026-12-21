import gsap from "gsap"
import { useEffect, useMemo, useRef, useState } from "react"

import { Container } from "@/components/layout/Container"
import { OutfitDialog } from "@/components/OutfitDialog"
import { EmptyState } from "@/components/states/EmptyState"
import { ErrorState } from "@/components/states/ErrorState"
import { LoadingState } from "@/components/states/LoadingState"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { allOutfits } from "@/lib/api"
import { planDays, type Day } from "@/lib/dayPlan"
import { DAY_PARTS } from "@/lib/dayParts"
import { prefersReducedMotion } from "@/lib/motion"
import { cardBg } from "@/lib/placeholder"
import { whyTemplate } from "@/lib/whyTemplate"
import { useWardrobe } from "@/store/useWardrobe"
import type { Outfit } from "@/types"

const weekday = (d: Day, i: number) => (i === 0 ? "Today" : d.date.toLocaleDateString(undefined, { weekday: "short" }))
const dateText = (d: Day) => d.date.toLocaleDateString(undefined, { day: "numeric", month: "short" })

// One outfit as four small pictures. Click to open it big.
function OutfitCard({ outfit, onOpen }: { outfit: Outfit; onOpen: () => void }) {
  const pieces = [outfit.top, outfit.bottom, outfit.shoes, outfit.layer].filter((p) => !!p)
  return (
    <button type="button" onClick={onOpen} aria-label="Open outfit" className="flex w-[78%] shrink-0 snap-start gap-1.5 rounded-2xl border-2 border-ink bg-panel p-2.5 sm:w-auto sm:gap-2 sm:p-3">
      {pieces.map((p) => (
        <span key={p.id} style={{ backgroundColor: cardBg(p.colour) }} className="relative aspect-square min-w-0 flex-1 overflow-hidden rounded-lg">
          <img src={p.image_url} alt={p.name} className="absolute inset-[10%] size-[80%] object-contain" />
        </span>
      ))}
    </button>
  )
}

// A plan for the coming days: pick a day, see its morning, evening and night outfit.
export default function AllStaplesPage() {
  const { sessionId, items, setAddOpen } = useWardrobe()
  const [outfits, setOutfits] = useState<Outfit[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [dayIndex, setDayIndex] = useState(0)
  const [open, setOpen] = useState<{ slot: number; outfit: number } | null>(null) // which outfit of which part is open
  const panelRef = useRef<HTMLDivElement>(null)

  // Ask again whenever the photos change.
  useEffect(() => {
    if (items.length === 0) return
    let cancelled = false
    allOutfits(sessionId, items)
      .then((o) => {
        if (cancelled) return
        setOutfits(o)
        setFailed(false)
      })
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [sessionId, items, attempt])

  const days = useMemo(() => planDays(outfits ?? []), [outfits])
  const day = days[dayIndex]

  // The day's outfits slide in softly when you pick another day.
  useEffect(() => {
    if (!panelRef.current || prefersReducedMotion()) return
    const tween = gsap.fromTo(panelRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", clearProps: "opacity,transform" })
    return () => {
      tween.kill()
    }
  }, [dayIndex])

  if (items.length === 0) {
    return (
      <Container className="py-10">
        <EmptyState
          action={
            <Button size="lg" onClick={() => setAddOpen(true)}>
              Add clothes
            </Button>
          }
        />
      </Container>
    )
  }
  if (failed) {
    return (
      <Container>
        <ErrorState message="We couldn't work out your outfits." onRetry={() => setAttempt((n) => n + 1)} />
      </Container>
    )
  }
  if (!outfits) {
    return (
      <Container>
        <LoadingState />
      </Container>
    )
  }
  if (days.every((d) => d.slots.length === 0)) {
    return (
      <Container className="py-10">
        <EmptyState message="These pieces don't make an outfit yet. Try adding more clothes." />
      </Container>
    )
  }

  return (
    <>
      <section className="px-4 pt-10 pb-6 text-center lg:pt-14 lg:pb-8">
        <h1 className="text-[36px] leading-[1.1] tracking-tight uppercase lg:text-[64px]">All staples</h1>
      </section>

      <Container className="pb-24">
        <Tabs value={String(dayIndex)} onValueChange={(v) => setDayIndex(Number(v))}>
          <TabsList variant="line" className="w-full justify-between gap-1">
            {days.map((d, i) => (
              <TabsTrigger key={i} value={String(i)} className="flex-col gap-0 px-1 py-2">
                <span className="text-sm">{weekday(d, i)}</span>
                <span className="mono text-[11px] text-muted-foreground">{dateText(d)}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <div ref={panelRef} className="pt-4">
            {days.map((d, i) => (
              <TabsContent key={i} value={String(i)} className="space-y-6">
                {d.slots.map((slot, si) => {
                  const part = DAY_PARTS.find((p) => p.id === slot.partId)!
                  return (
                    <div key={slot.partId} className="space-y-3">
                      <part.icon className={`size-8 ${part.colour}`} strokeWidth={1.75} aria-label={part.label} />
                      <div className="-mx-4 flex scroll-px-4 snap-x gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))] sm:overflow-visible sm:px-0 lg:gap-4">
                        {slot.outfits.map((o, oi) => (
                          <OutfitCard key={o.combo_key} outfit={o} onOpen={() => setOpen({ slot: si, outfit: oi })} />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </TabsContent>
            ))}
          </div>
        </Tabs>

        <OutfitDialog outfits={open ? day.slots[open.slot].outfits : []} newItemId="" index={open?.outfit ?? null} onClose={() => setOpen(null)} fallbackWhy={whyTemplate} />
      </Container>
    </>
  )
}
