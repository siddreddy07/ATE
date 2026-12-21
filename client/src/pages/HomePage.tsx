import { useEffect, useState } from "react"

import { BottomBar } from "@/components/layout/BottomBar"
import { Container } from "@/components/layout/Container"
import { ClosetRail } from "@/components/ClosetRail"
import { HowItWorks } from "@/components/HowItWorks"
import { InlineCap } from "@/components/InlineCap"
import { WardrobeGallery } from "@/components/WardrobeGallery"
import { PickResult } from "@/components/PickResult"
import { SectionLabel } from "@/components/SectionLabel"
import { Button } from "@/components/ui/button"
import { sampleRecommendation, sampleWardrobe } from "@/data/fixtures"
import { pingServer } from "@/lib/api"
import { useWardrobe } from "@/store/useWardrobe"

const tee = sampleWardrobe[0]
const sneakers = sampleWardrobe[4]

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
            One <InlineCap src={tee.image_url} colour={tee.colour} /> piece.
          </span>
          <span className="block">
            Every <InlineCap src={sneakers.image_url} colour={sneakers.colour} /> outfit.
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

      <Container className="pb-16 lg:pb-24">
        <div className="relative overflow-hidden rounded-[32px] bg-panel lg:h-[640px]">
          <div className="relative z-10 m-4 max-w-sm rounded-3xl bg-white p-6 text-black lg:absolute lg:top-8 lg:left-8 lg:m-0">
            <p className="mono leading-relaxed">
              Staple counts every outfit your clothes can make, then finds the one piece that adds the most. Add up to 8 photos and see your top 3 picks.
            </p>
            <Button className="mt-6 bg-black text-white hover:bg-black/85" onClick={() => setAddOpen(true)}>
              Try with my clothes ↗
            </Button>
          </div>
          <div className="h-[380px] lg:absolute lg:inset-0 lg:h-auto">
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
        <Button size="lg" className="w-full" onClick={() => setAddOpen(true)}>
          Try with my clothes
        </Button>
      </BottomBar>
    </div>
  )
}
