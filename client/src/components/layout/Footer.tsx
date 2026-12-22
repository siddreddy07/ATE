import { useRef } from "react"
import { Link } from "react-router"

import { BRAND } from "@/brand"
import { Container } from "@/components/layout/Container"
import { Button } from "@/components/ui/button"
import { cardBg } from "@/lib/placeholder"
import { sampleWardrobe } from "@/data/fixtures"
import { BrandLetters } from "@/components/layout/BrandLetters"
import { useBump } from "@/lib/useBump"
import { useWardrobe } from "@/store/useWardrobe"

// A lookbook ticker: garment tiles and black word pills drift by, stopping when you point at it.
function LookbookTicker() {
  const words = ["One piece", "Every outfit", "Wear it your way"]
  const row = (
    <div className="flex shrink-0 items-center gap-4 pr-4 lg:gap-6 lg:pr-6">
      {sampleWardrobe.map((item, i) => (
        <div key={item.id} className="flex items-center gap-4 lg:gap-6">
          <div
            style={{ backgroundColor: cardBg(item.colour) }}
            className={`grid size-32 shrink-0 place-items-center rounded-[28px] lg:size-48 ${i % 2 ? "rotate-3" : "-rotate-3"}`}
          >
            <img src={item.image_url} alt="" className="size-[72%] object-contain" />
          </div>
          {i % 2 === 0 && (
            <span className="shrink-0 rounded-full border border-white px-7 py-3 text-[26px] leading-none tracking-tight whitespace-nowrap text-white uppercase lg:px-10 lg:py-5 lg:text-[44px]">
              {words[(i / 2) % words.length]}
            </span>
          )}
        </div>
      ))}
    </div>
  )
  return (
    <div aria-hidden className="group overflow-hidden py-6">
      <div className="flex w-max animate-[marquee_70s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  )
}

export function Footer() {
  const setAddOpen = useWardrobe((s) => s.setAddOpen)
  const bigMark = useRef<HTMLSpanElement>(null)
  useBump(bigMark, { onScroll: true, drop: 80, stagger: 0.18 })
  return (
    <footer className="mt-auto overflow-hidden bg-panel text-foreground">
      <Container className="flex flex-col items-start gap-6 pt-12 lg:flex-row lg:items-end lg:justify-between lg:pt-20">
        <p className="max-w-2xl text-[30px] leading-[1.02] tracking-tight uppercase lg:text-[48px]">
          Stop buying outfits. Buy the one piece that makes them.
        </p>
        <Button size="lg" variant="brand" onClick={() => setAddOpen(true)}>
            Try with my clothes ↗
          </Button>
      </Container>
      <div className="mt-10 lg:mt-16">
        <LookbookTicker />
      </div>
      <p aria-hidden className="pb-6 text-center text-[20vw] leading-[0.9] tracking-tight whitespace-nowrap uppercase select-none">
        <BrandLetters ref={bigMark} text={BRAND.name} className="inline-block font-brand" />
      </p>
      <Container className="mono flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t py-5 pb-24 lg:pb-6">
        <p>Built by N Siddharth Reddy</p>
        <Link to="/credits" className="underline underline-offset-4">
          Image credits ↗
        </Link>
      </Container>
    </footer>
  )
}
