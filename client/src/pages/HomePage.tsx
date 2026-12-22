import { useEffect, useState } from "react"

import { BottomBar } from "@/components/layout/BottomBar"
import { Container } from "@/components/layout/Container"
import { ClosetRail } from "@/components/ClosetRail"
import { HowItWorks } from "@/components/HowItWorks"
import { RotatingCap, type CapItem } from "@/components/RotatingCap"
import { WardrobeGallery } from "@/components/WardrobeGallery"
import { PickResult } from "@/components/PickResult"
import { SectionLabel } from "@/components/SectionLabel"
import { Button } from "@/components/ui/button"
import { sampleRecommendation, sampleWardrobe } from "@/data/fixtures"
import { pingServer } from "@/lib/api"
import { placeholderImage } from "@/lib/placeholder"
import { useWardrobe } from "@/store/useWardrobe"

// What the two headline capsules cycle through.
const cap = (category: "top" | "bottom" | "shoes" | "layer", colour: string): CapItem => ({ src: placeholderImage(category, colour), colour })
const TOPS: CapItem[] = [cap("top", "white"), cap("top", "navy"), cap("layer", "black"), cap("top", "beige"), cap("layer", "olive")]
const SHOES: CapItem[] = [cap("shoes", "white"), cap("shoes", "brown"), cap("shoes", "black"), cap("shoes", "grey"), cap("shoes", "navy")]

export default function HomePage() {
  // Wake a sleeping server; the page itself never waits on it.
  useEffect(() => {
    void pingServer()
  }, [])

  const setAddOpen = useWardrobe((s) => s.setAddOpen)
  const [selected, setSelected] = useState(0)
  const { picks } = sampleRecommendation

  return (
    <div>
      <section className="px-4 pt-12 pb-10 text-center lg:pt-20 lg:pb-14">
        <h1 className="mx-auto max-w-6xl text-[44px] leading-[1.1] tracking-tight uppercase lg:text-[108px] lg:leading-[1.02]">
          <span className="block">
            One <RotatingCap items={TOPS} /> piece.
          </span>
          <span className="block">
            Every <RotatingCap items={SHOES} startDelay={2.4} /> outfit.
          </span>
        </h1>
        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:mt-10">
          {["Your wardrobe", "One new piece"].map((t) => (
            <span key={t} className="mono rounded-full border border-ink px-4 py-2">
              {t}
            </span>
          ))}
        </div>
      </section>

      <Container className="pb-12 lg:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-panel lg:h-[640px] lg:rounded-[32px]">
          <div className="relative z-10 m-2.5 rounded-2xl bg-white p-4 text-black sm:m-3 sm:flex sm:items-center sm:gap-5 sm:p-5 lg:absolute lg:top-8 lg:left-8 lg:m-0 lg:block lg:max-w-sm lg:rounded-3xl lg:p-6">
            <p className="mono text-[13px] leading-snug sm:flex-1 sm:text-[14px] lg:text-[13px] lg:leading-relaxed">
              ATE counts every outfit your clothes can make, then finds the one piece that adds the most. Add up to 8 photos and see your top 3 picks.
            </p>
            <Button variant="brand" className="mt-3 w-full sm:mt-0 sm:w-auto sm:shrink-0 lg:mt-6 lg:w-auto" onClick={() => setAddOpen(true)}>
              Try with my clothes ↗
            </Button>
          </div>
          <div className="h-[300px] sm:h-[400px] lg:absolute lg:inset-0 lg:h-auto">
            <WardrobeGallery items={sampleWardrobe} showTitles />
          </div>
        </div>
      </Container>

      <Container className="space-y-20 pb-16 lg:space-y-32 lg:pb-24">
        <section className="space-y-8">
          <SectionLabel note="From the sample wardrobe below">A sample result</SectionLabel>
          <PickResult picks={picks} selected={selected} onSelect={setSelected} />
        </section>

        <section className="space-y-8">
          <SectionLabel note="6 pieces">The sample wardrobe</SectionLabel>
          <ClosetRail items={sampleWardrobe} />
        </section>

        <HowItWorks />
      </Container>

      <BottomBar>
        <Button size="lg" variant="brand" className="w-full" onClick={() => setAddOpen(true)}>
          Try with my clothes
        </Button>
      </BottomBar>
    </div>
  )
}
