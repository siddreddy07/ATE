import { useMemo, useState } from "react"

import { MatchToy, MuseToy, PlanToy, SnapToy } from "@/components/CrewToys"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { UserAvatar } from "@/components/UserAvatar"
import { assistants } from "@/data/assistants"
import { sampleRecommendation, sampleWardrobe } from "@/data/fixtures"
import { currentUser } from "@/data/user"
import { allOutfitsFor, recommendFor } from "@/lib/mockEngine"
import { useWardrobe } from "@/store/useWardrobe"

// The crew's room: pick a helper, it takes the stage and you play with what it does.
// Phones pick from a dock under the thumb; wide screens from a line-up above the stage.
export default function AssistantsPage() {
  const { items, setAddOpen } = useWardrobe()
  const [on, setOn] = useState(0)
  const [line, setLine] = useState<string | null>(null)
  const a = assistants[on]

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
    <div className="overflow-x-clip pb-28 lg:pb-12">
      <Reveal>
      <h1 className="display flex flex-wrap items-center justify-center gap-x-4 px-4 pt-1 text-center text-[clamp(36px,9vw,64px)]">
        Hey <UserAvatar size={64} className="size-11 -rotate-6 lg:size-14" /> {currentUser.name}.
      </h1>
      <p className="mt-1 px-4 text-center text-[15px] text-muted-foreground">
        Pick someone from your crew. They&rsquo;re playing with {mine ? "your clothes" : "the sample wardrobe"}.
      </p>
      </Reveal>

      <ul aria-label="Your crew" className="fixed inset-x-3 bottom-3 z-20 flex justify-between rounded-full border border-white/15 bg-neutral-900/90 px-3 py-2 backdrop-blur lg:static lg:mt-3 lg:justify-center lg:gap-12 lg:border-0 lg:bg-transparent lg:backdrop-blur-none">
        {assistants.map((x, i) => (
          <li key={x.name}>
            <button
              type="button"
              aria-pressed={i === on}
              onClick={() => {
                setOn(i)
                setLine(null)
              }}
              className={`group flex w-18 flex-col items-center gap-1 transition-[transform,opacity] duration-300 ease-out lg:w-24 ${i === on ? "-translate-y-1 lg:scale-110" : "opacity-55 hover:opacity-100"}`}
            >
              <x.Face name={x.name} avatar={x.face} size={112} shape="auto" motion={i === on ? "always" : "off"} aria-hidden className="size-11 group-hover:-rotate-6 lg:size-16" />
              <span className={`text-[13px] font-bold lg:text-[16px] ${i === on ? "text-brand" : ""}`}>{x.name}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* What the helper made from your clothes comes first and gets the room; the helper itself stays small beside it. */}
      <Reveal delay={0.1}>
      <section aria-label={a.name} className="mx-auto mt-4 flex max-w-6xl flex-col gap-5 px-4 lg:mt-6 lg:grid lg:grid-cols-[19rem_1fr] lg:items-start lg:gap-12">
        <div className="contents lg:flex lg:flex-col lg:gap-4">
          <div className="order-1 flex items-center gap-3 lg:flex-col lg:items-start">
            <div key={a.name} className="shrink-0 animate-pop">
              <a.Face name={a.name} avatar={a.face} size={112} shape="auto" motion="auto" interactive title={a.name} className="size-16 lg:size-28" />
            </div>
            <p aria-live="polite" className="relative min-w-0 rounded-3xl bg-white px-4 py-3 text-[15px] leading-snug font-bold text-black lg:text-[17px]">
              <span aria-hidden className="absolute top-1/2 -left-1.5 size-3 -translate-y-1/2 rotate-45 bg-white lg:-top-1.5 lg:left-8 lg:translate-y-0" />
              <span className="relative">{line ?? a.says}</span>
            </p>
          </div>
          <div className="order-3 space-y-2 text-center lg:text-left">
            <h2 className="display text-[32px] lg:text-[40px]">{a.role}</h2>
            <p className="text-[15px] leading-snug text-muted-foreground">{a.does}</p>
            <p className="text-[14px] font-semibold">
              <span aria-hidden className={`mr-2 inline-block size-2.5 rounded-full ${a.live ? "bg-brand" : "bg-muted-foreground"}`} />
              {a.live ? "Working now" : "Not connected yet"}
            </p>
          </div>
        </div>

        <div key={a.name} className="order-2 min-w-0 space-y-4">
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
