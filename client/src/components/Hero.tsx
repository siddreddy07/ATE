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
    <section className="overflow-hidden px-4 pt-8 pb-4 text-center lg:pt-6">
      <Reveal delay={wait}>
        <h1 className="display mx-auto max-w-6xl text-[clamp(52px,14vw,96px)] lg:text-[clamp(72px,7.2vw,108px)]">
          Find your wardrobe&rsquo;s <span className="lg:block">missing piece.</span>
        </h1>
      </Reveal>

      <Reveal delay={wait + 0.1}>
        <div className="relative mx-auto mt-4 h-[380px] max-w-6xl sm:h-[500px] lg:h-[340px]">
          {owned.map((item, i) => (
            <Drag key={item._id} className={`absolute h-[46%] lg:h-[62%] ${SPOTS[i]}`}>
              <div className="sticker-float size-full" style={{ animationDelay: `${i * -1.4}s` }}>
                <Garment src={item.image_url} alt={item.name} />
              </div>
            </Drag>
          ))}
          <Drag className="absolute top-[24%] left-[24%] z-10 h-[52%] w-[52%] lg:top-[12%] lg:left-[37%] lg:h-[74%] lg:w-[26%]">
            <Garment src={pick.item.image_url} alt={pick.item.name} className="scale-110 -rotate-6" />
            <p className="absolute -top-4 -right-1 grid size-24 rotate-12 place-content-center rounded-full bg-brand text-white lg:size-28">
              <span className="display text-[40px] tabular-nums lg:text-[48px]">+{pick.adds}</span>
              <span className="text-[12px] leading-none font-bold">{newOutfits(pick.adds)}</span>
            </p>
            <p className="absolute -bottom-4 left-1/2 -translate-x-1/2 -rotate-3 rounded-full bg-white px-4 py-1.5 text-[14px] font-bold whitespace-nowrap text-black">the missing one</p>
          </Drag>
        </div>
      </Reveal>

      <Reveal delay={wait + 0.2}>
        <p className="mx-auto mt-6 max-w-[36ch] text-[19px] leading-snug lg:text-[24px]">Upload clothes you already own. ATE picks the new pieces to buy that work with the most of them.</p>
        <h2 className="mt-8 text-[18px] font-bold">What clothes do you already own?</h2>
        <p className="mx-auto mt-1 max-w-[52ch] text-[15px] leading-snug text-muted-foreground">Add a few clothes you already own. A top and a bottom is enough to start. ATE picks the new pieces to buy that go with them.</p>
        <Button size="lg" variant="brand" className="mt-5 h-14 w-full rounded-full text-[18px] sm:w-auto sm:px-12" onClick={onAdd}>
          Add clothing items
        </Button>
      </Reveal>
    </section>
  )
}
