import { useState } from "react"

import { Drag } from "@/components/Drag"
import { Garment } from "@/components/Garment"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { curtainDelay } from "@/lib/splash"
import { newOutfits } from "@/lib/words"
import type { Item, Pick } from "@/types"

// Where each owned piece sits on the stage (phones first, then desktop) and how it tilts.
const SPOTS = [
  "left-[0%] top-[2%] w-[38%] -rotate-12 lg:left-[2%] lg:w-[21%]",
  "right-[1%] top-[0%] w-[26%] rotate-12 lg:right-[20%] lg:w-[14%]",
  "left-[3%] bottom-[0%] w-[38%] rotate-6 lg:left-[21%] lg:w-[19%]",
  "right-[0%] bottom-[3%] w-[34%] -rotate-6 lg:right-[1%] lg:w-[18%]",
]

// The top of Home: a headline over a pile of what you own, with the piece you're missing called out in the middle.
export function Hero({ pick, wardrobe, onAdd }: { pick: Pick; wardrobe: Item[]; onAdd: () => void }) {
  const [wait] = useState(curtainDelay) // the top enters as the intro curtain lifts
  const owned = wardrobe.filter((i) => ["s1", "s3", "s5", "s6"].includes(i._id))
  return (
    <section className="overflow-hidden px-4 pt-3 pb-4 text-center">
      <Reveal delay={wait}>
        <h1 className="display mx-auto max-w-6xl text-[clamp(32px,9vw,56px)] lg:text-[clamp(44px,4.4vw,68px)]">
          Find your wardrobe&rsquo;s <span className="lg:block">missing piece.</span>
        </h1>
      </Reveal>

      <Reveal delay={wait + 0.1}>
        <div className="relative mx-auto mt-3 h-[clamp(170px,calc(100svh-31rem),290px)] max-w-[20rem] sm:max-w-md lg:h-[clamp(170px,calc(100svh-27rem),320px)] lg:max-w-3xl">
          {owned.map((item, i) => (
            <Drag key={item._id} className={`absolute h-[46%] lg:h-[62%] ${SPOTS[i]}`}>
              <div className="sticker-float size-full" style={{ animationDelay: `${i * -1.4}s` }}>
                <Garment src={item.image_url} alt={item.name} />
              </div>
            </Drag>
          ))}
          <Drag className="absolute top-[24%] left-[24%] z-10 h-[52%] w-[52%] lg:top-[12%] lg:left-[37%] lg:h-[74%] lg:w-[26%]">
            <Garment src={pick.item.image_url} alt={pick.item.name} className="-rotate-6" />
            <p className="absolute -top-4 -right-1 grid size-16 rotate-12 place-content-center rounded-full bg-brand text-white lg:size-20">
              <span className="display text-[26px] tabular-nums lg:text-[34px]">+{pick.adds}</span>
              <span className="text-[10px] leading-none font-bold">{newOutfits(pick.adds)}</span>
            </p>
            <p className="absolute -bottom-4 left-1/2 -translate-x-1/2 -rotate-3 rounded-full bg-white px-3 py-1 text-[12px] font-bold whitespace-nowrap text-black">the missing one</p>
          </Drag>
        </div>
      </Reveal>

      <Reveal delay={wait + 0.2}>
        <p className="mx-auto mt-5 max-w-[46ch] text-[15px] leading-snug lg:max-w-none lg:text-[18px]">Upload clothes you already own. ATE picks the new pieces to buy that work with the most of them.</p>
        <h2 className="mt-3 text-[16px] font-bold lg:text-[18px]">What clothes do you already own?</h2>
        <p className="mx-auto mt-1 max-w-[52ch] text-[13px] leading-snug text-muted-foreground lg:max-w-none lg:text-[15px]">Add a few clothes you already own. A top and a bottom is enough to start. ATE picks the new pieces to buy that go with them.</p>
        <Button size="lg" variant="brand" className="mt-3 h-12 w-full rounded-full text-[16px] sm:w-auto sm:px-12" onClick={onAdd}>
          Add clothing items
        </Button>
      </Reveal>
    </section>
  )
}
