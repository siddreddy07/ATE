import gsap from "gsap"
import { useEffect, useMemo, useRef, useState } from "react"

import { Container } from "@/components/layout/Container"
import { PageTitle } from "@/components/layout/PageTitle"
import { Look } from "@/components/Look"
import { Reveal } from "@/components/Reveal"
import { OutfitDialog } from "@/components/OutfitDialog"
import { EmptyState } from "@/components/states/EmptyState"
import { ErrorState } from "@/components/states/ErrorState"
import { AteLoader } from "@/components/states/AteLoader"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { allOutfits } from "@/lib/api"
import { planDays, type Day } from "@/lib/dayPlan"
import { DAY_PARTS } from "@/lib/dayParts"
import { prefersReducedMotion } from "@/lib/motion"
import { whyTemplate } from "@/lib/whyTemplate"
import { useWardrobe } from "@/store/useWardrobe"
import type { Outfit } from "@/types"

const weekday = (d: Day, i: number) => (i === 0 ? "Today" : d.date.toLocaleDateString(undefined, { weekday: "short" }))
const dateText = (d: Day) => d.date.toLocaleDateString(undefined, { day: "numeric", month: "short" })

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
    const tween = gsap.fromTo(panelRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.2, ease: "power3.out", clearProps: "opacity,transform" })
    return () => {
      tween.kill()
    }
  }, [dayIndex])

  if (items.length === 0) {
    return (
      <Container className="py-10">
        <EmptyState
          action={
            <Button size="lg" variant="brand" onClick={() => setAddOpen(true)}>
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
        <AteLoader label="Reading your clothes" className="min-h-[70svh]" />
      </Container>
    )
  }
  if (days.every((d) => d.slots.length === 0)) {
    return (
      <Container className="py-10">
        <EmptyState
          message="No full outfit yet. Add a top, bottom and shoes that go together."
          action={
            <Button size="lg" variant="brand" onClick={() => setAddOpen(true)}>
              Add clothes
            </Button>
          }
        />
      </Container>
    )
  }

  return (
    <>
      <Container className="pb-24">
        <PageTitle title="All staples">A week of outfits from the clothes you already own.</PageTitle>
        <Reveal delay={0.1}>
        <Tabs value={String(dayIndex)} onValueChange={(v) => setDayIndex(Number(v))}>
          <TabsList variant="line" className="w-full justify-between gap-0 border-b p-0 group-data-horizontal/tabs:h-auto">
            {days.map((d, i) => (
              <TabsTrigger key={i} value={String(i)} className="flex-col gap-0 rounded-none px-0.5 py-3 group-data-horizontal/tabs:after:bottom-[-1px] group-data-horizontal/tabs:after:h-[3px] after:bg-brand">
                <span className="text-[15px] font-bold uppercase lg:text-[20px]">{weekday(d, i)}</span>
                <span className="text-[12px] text-muted-foreground">{dateText(d)}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <div ref={panelRef} className="pt-2">
            {days.map((d, i) => (
              <TabsContent key={i} value={String(i)}>
                {d.slots.map((slot, si) => {
                  const part = DAY_PARTS.find((p) => p.id === slot.partId)!
                  return (
                    <section key={slot.partId} className="grid gap-4 border-b py-8 lg:grid-cols-[14rem_1fr] lg:gap-8">
                      <h2 className="display flex items-center gap-3 self-start text-[36px] lg:text-[48px]">
                        <part.icon className="size-7" strokeWidth={2.5} aria-hidden />
                        {part.label}
                      </h2>
                      <ul className="-mx-4 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
                        {slot.outfits.map((o, oi) => (
                          <li key={o.combo_key} className="w-[64%] shrink-0 snap-start sm:w-auto">
                            <button type="button" aria-label={`Open ${part.label.toLowerCase()} outfit ${oi + 1}`} onClick={() => setOpen({ slot: si, outfit: oi })} className="block w-full">
                              <Look outfit={o} />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )
                })}
              </TabsContent>
            ))}
          </div>
        </Tabs>
        </Reveal>

        <OutfitDialog outfits={open ? day.slots[open.slot].outfits : []} newItemId="" index={open?.outfit ?? null} onClose={() => setOpen(null)} fallbackWhy={whyTemplate} />
      </Container>
    </>
  )
}
