import { useState } from "react"
import { Link } from "react-router"

import { Garment } from "@/components/Garment"
import { Look } from "@/components/Look"
import { Button } from "@/components/ui/button"
import { planDays } from "@/lib/dayPlan"
import { DAY_PARTS } from "@/lib/dayParts"
import { whyTemplate } from "@/lib/whyTemplate"
import { newOutfits } from "@/lib/words"
import type { Item, Outfit, Pick } from "@/types"

// Something to play with for each helper. `say` puts words in the helper's speech bubble.
type Say = (line: string) => void

// A row of pieces to tap.
function Pieces({ items, on, onPick }: { items: Item[]; on: number; onPick: (i: number) => void }) {
  return (
    <ul className="flex flex-wrap justify-center gap-2">
      {items.map((item, i) => (
        <li key={item._id}>
          <button type="button" aria-label={item.name} aria-pressed={i === on} onClick={() => onPick(i)} className={`block size-12 p-1 transition-[transform,opacity] duration-200 sm:size-20 ${i === on ? "scale-115 -rotate-6" : "opacity-45 hover:opacity-100"}`}>
            <Garment src={item.image_url} />
          </button>
        </li>
      ))}
    </ul>
  )
}

const STICKERS = ["top-0 left-0 -rotate-12", "top-[8%] right-0 rotate-6", "top-[46%] left-0 rotate-6", "top-[52%] right-0 -rotate-6", "bottom-0 left-1/2 -translate-x-1/2 rotate-2"]

export function SnapToy({ wardrobe, say }: { wardrobe: Item[]; say: Say }) {
  const [on, setOn] = useState(0)
  const item = wardrobe[on] ?? wardrobe[0]
  const tags = [item.category, item.colour, `${item.fit} fit`, `formality ${item.formality}/5`, item.occasions.join(" + ")]
  return (
    <div className="space-y-2 lg:space-y-6">
      <div className="relative mx-auto h-[clamp(11rem,calc(100svh-30rem),20rem)] lg:h-[clamp(16rem,40vh,26rem)] max-w-md">
        <div key={item._id} className="absolute inset-x-[18%] inset-y-[6%] animate-pop">
          <Garment src={item.image_url} alt={item.name} />
        </div>
        {tags.map((t, i) => (
          <span key={item._id + t} style={{ animationDelay: `${120 + i * 90}ms` }} className={`absolute animate-pop rounded-full bg-white px-3 py-1.5 text-[14px] font-bold whitespace-nowrap text-black shadow-lg ${STICKERS[i]}`}>
            {t}
          </span>
        ))}
      </div>
      <Pieces
        items={wardrobe}
        on={on}
        onPick={(i) => {
          setOn(i)
          say(`${wardrobe[i].name}: ${wardrobe[i].colour}, ${wardrobe[i].fit}. Change anything I got wrong.`)
        }}
      />
    </div>
  )
}

export function MatchToy({ picks, say }: { picks: Pick[]; say: Say }) {
  const [on, setOn] = useState(0)
  const pick = picks[on] ?? picks[0]
  if (!pick) return null
  return (
    <div className="space-y-4 text-center">
      <div key={pick.item._id} className="flex items-center justify-center gap-2 sm:gap-6">
        <span className="block h-44 w-1/2 max-w-64 -rotate-6 animate-pop sm:h-64">
          <Garment src={pick.item.image_url} alt={pick.item.name} />
        </span>
        <p className="animate-pop" style={{ animationDelay: "120ms" }}>
          <span className="display block text-[96px] text-brand tabular-nums sm:text-[140px]">+{pick.adds}</span>
          <span className="font-bold">{newOutfits(pick.adds)}</span>
        </p>
      </div>
      <Pieces
        items={picks.map((p) => p.item)}
        on={on}
        onPick={(i) => {
          setOn(i)
          say(`${picks[i].item.name}: +${picks[i].adds} ${newOutfits(picks[i].adds)}.`)
        }}
      />
      <Button size="lg" variant="brand" nativeButton={false} render={<Link to="/result" />}>
        See my picks
      </Button>
    </div>
  )
}

export function MuseToy({ outfits, newIds, say }: { outfits: Outfit[]; newIds: string[]; say: Say }) {
  const [on, setOn] = useState(0)
  const outfit = outfits[on % outfits.length]
  if (!outfit) return null
  return (
    <div className="space-y-6 text-center">
      <div key={outfit.combo_key} className="mx-auto w-[clamp(13rem,34vh,20rem)] animate-pop">
        <Look outfit={outfit} newItemId={newIds} />
      </div>
      <Button
        size="lg"
        variant="brand"
        onClick={() => {
          const next = (on + 1) % outfits.length
          setOn(next)
          say(outfits[next].why ?? whyTemplate(outfits[next]))
        }}
      >
        Shuffle the look
      </Button>
    </div>
  )
}

export function PlanToy({ outfits, newIds, say }: { outfits: Outfit[]; newIds: string[]; say: Say }) {
  const [on, setOn] = useState(0)
  const [days] = useState(() => planDays(outfits))
  const slots = days[on].slots
  const name = (i: number) => (i === 0 ? "Today" : days[i].date.toLocaleDateString(undefined, { weekday: "long" }))
  return (
    <div className="space-y-6 text-center">
      <ul className="flex justify-center gap-1.5 sm:gap-2">
        {days.map((d, i) => (
          <li key={i}>
            <button
              type="button"
              aria-label={name(i)}
              aria-pressed={i === on}
              onClick={() => {
                setOn(i)
                say(`${name(i)} is sorted.`)
              }}
              className={`grid size-11 place-content-center rounded-full text-[15px] font-bold transition-transform duration-200 sm:size-14 ${i === on ? "-rotate-12 scale-110 bg-brand text-white" : "bg-white/10 hover:bg-white/25"}`}
            >
              {d.date.getDate()}
            </button>
          </li>
        ))}
      </ul>
      <ul key={on} className="flex justify-center gap-4">
        {slots.map((slot) => (
          <li key={slot.partId} className="w-1/3 max-w-44 animate-pop">
            <Look outfit={slot.outfits[0]} newItemId={newIds} />
            <p className="mt-2 font-bold">{DAY_PARTS.find((p) => p.id === slot.partId)?.label}</p>
          </li>
        ))}
      </ul>
      <Button size="lg" variant="brand" nativeButton={false} render={<Link to="/staples" />}>
        Open my week
      </Button>
    </div>
  )
}
