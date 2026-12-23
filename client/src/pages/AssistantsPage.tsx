import { motion, useReducedMotion } from "motion/react"
import { useMemo, useState } from "react"

import { MatchToy, MuseToy, PlanToy, SnapToy } from "@/components/CrewToys"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { assistants } from "@/data/assistants"
import { sampleRecommendation, sampleWardrobe } from "@/data/fixtures"
import { allOutfitsFor, recommendFor } from "@/lib/mockEngine"
import { useWardrobe } from "@/store/useWardrobe"

// The crew's room: pick a helper, it takes the stage and you play with what it does.
// Phones pick from a dock under the thumb; wide screens from a line-up above the stage.
export default function AssistantsPage() {
  const { items, setAddOpen } = useWardrobe()
  const [on, setOn] = useState(0)
  const [line, setLine] = useState<string | null>(null)
  const a = assistants[on]
  const still = useReducedMotion()

  // Your clothes once they make an outfit, the sample wardrobe until then.
  const { wardrobe, picks, mine } = useMemo(() => {
    const own = recommendFor(items)
    return own.picks.length ? { wardrobe: items, picks: own.picks, mine: true } : { wardrobe: sampleWardrobe, picks: sampleRecommendation.picks, mine: false }
  }, [items])
  // Your own outfits when you have them. With none yet (say, no shoes), they borrow Match's picks, marked "new".
  const { outfits, newIds } = useMemo(() => {
    const own = allOutfitsFor(wardrobe)
    return own.length ? { outfits: own, newIds: [] } : { outfits: picks.flatMap((p) => p.outfits), newIds: picks.map((p) => p.item._id) }
  }, [wardrobe, picks])

  return (
    <div className="overflow-x-clip pb-20 lg:pb-12">
      <h1 className="sr-only">Your crew</h1>

      <ul aria-label="Your crew" className="fixed inset-x-2 bottom-2 z-20 flex gap-1 rounded-full border border-white/20 bg-gradient-to-b from-white/18 to-white/5 p-1.5 shadow-[inset_0_1px_1px_rgb(255_255_255/0.45),inset_0_-8px_16px_rgb(255_255_255/0.06),0_12px_32px_rgb(0_0_0/0.55)] backdrop-blur-xl backdrop-saturate-200 lg:static lg:mx-auto lg:mt-4 lg:w-max lg:justify-center lg:gap-6">
        {assistants.map((x, i) => (
          <li key={x.name} className="flex-1 lg:flex-none">
            <button
              type="button"
              aria-pressed={i === on}
              onClick={() => {
                setOn(i)
                setLine(null)
              }}
              className={`group relative isolate flex min-h-11 w-full flex-col items-center justify-center gap-0.5 rounded-full py-1 transition-opacity duration-200 ease-out lg:w-16 ${i === on ? "" : "opacity-60 hover:opacity-100"}`}
            >
              {/* The glass bubble flows to whoever you pick. */}
              {i === on && (
                <motion.span
                  layoutId="crew-bubble"
                  aria-hidden
                  className="absolute inset-0 -z-10 rounded-full border border-white/30 bg-gradient-to-b from-white/30 to-white/10 shadow-[inset_0_1px_2px_rgb(255_255_255/0.7),0_4px_14px_rgb(0_0_0/0.35)]"
                  transition={still ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28 }}
                />
              )}
              <x.Face name={x.name} avatar={x.face} size={40} shape="auto" motion={i === on ? "always" : "off"} aria-hidden className="size-7 group-hover:-rotate-6 lg:size-10" />
              <span className={`text-[11px] font-bold lg:text-[13px]`}>{x.name}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* What the helper made from your clothes comes first and gets the room; the helper itself stays small beside it. */}
      <Reveal delay={0.1}>
      <section aria-label={a.name} className="mx-auto mt-2 flex max-w-6xl flex-col gap-2 px-4 lg:mt-6 lg:grid lg:grid-cols-[19rem_1fr] lg:items-start lg:gap-12">
        <div className="contents lg:flex lg:flex-col lg:gap-4">
          <div className="order-1 flex items-center gap-3 lg:flex-col lg:items-start">
            <div key={a.name} className="shrink-0 animate-pop">
              <a.Face name={a.name} avatar={a.face} size={112} shape="auto" motion="auto" interactive title={a.name} className="size-12 lg:size-28" />
            </div>
            <p aria-live="polite" className="relative min-w-0 rounded-3xl bg-white px-4 py-2 text-[14px] lg:py-3 leading-snug font-bold text-black lg:text-[17px]">
              <span aria-hidden className="absolute top-1/2 -left-1.5 size-3 -translate-y-1/2 rotate-45 bg-white lg:-top-1.5 lg:left-8 lg:translate-y-0" />
              <span className="relative">{line ?? a.says}</span>
            </p>
          </div>
          <div className="order-3 mt-3 space-y-2 text-center lg:mt-0 lg:text-left">
            <h2 className="display text-[32px] lg:text-[40px]">{a.role}</h2>
            <p className="text-[15px] leading-snug text-muted-foreground">{a.does}</p>
            <p className="text-[14px] font-semibold">
              <span aria-hidden className={`mr-2 inline-block size-2.5 rounded-full ${a.live ? "bg-brand" : "bg-muted-foreground"}`} />
              {a.live ? "Working now" : "Not connected yet"}
            </p>
          </div>
        </div>

        <div key={a.name} className="order-2 min-w-0 space-y-2 lg:space-y-4">
          {on === 0 && <SnapToy wardrobe={wardrobe} say={setLine} />}
          {on === 1 && <MatchToy picks={picks} say={setLine} />}
          {on === 2 && <MuseToy outfits={outfits} newIds={newIds} say={setLine} />}
          {on === 3 && <PlanToy outfits={outfits} newIds={newIds} say={setLine} />}
          {!mine && (
            <p className="text-center">
              <Button variant="outline" size="lg" onClick={() => setAddOpen(true)}>
                Use my own clothes
              </Button>
            </p>
          )}
        </div>
      </section>
      </Reveal>
    </div>
  )
}
