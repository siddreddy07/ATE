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
// The headline capsule alternates tops and shoes.
const MIXED: CapItem[] = TOPS.flatMap((t, i) => [t, SHOES[i]])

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
        <h1 className="mx-auto max-w-6xl text-[42px] leading-[1.1] tracking-tight uppercase lg:text-[96px] lg:leading-[1.02]">
          <span className="block">Find your wardrobe&rsquo;s</span>
          <span className="block">
            missing <RotatingCap items={MIXED} /> piece.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-[34ch] text-[17px] leading-snug text-muted-foreground sm:max-w-[44ch] sm:text-[20px] lg:mt-9 lg:max-w-[52ch] lg:text-[24px]">
          Upload clothes you already own. ATE picks the new pieces to buy that work with the most of them.
        </p>
      </section>

      <Container className="pb-12 lg:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-panel lg:h-[640px] lg:rounded-[32px]">
          <div className="relative z-10 m-2.5 rounded-2xl bg-white p-4 text-black sm:m-3 sm:flex sm:items-center sm:gap-5 sm:p-5 lg:absolute lg:top-8 lg:left-8 lg:m-0 lg:block lg:max-w-sm lg:rounded-3xl lg:p-6">
            <div className="sm:flex-1">
              <h2 className="text-[22px] leading-none tracking-tight uppercase lg:text-[28px]">What clothes do you already own?</h2>
              <p className="mono mt-2 text-[13px] leading-snug sm:text-[14px] lg:text-[13px] lg:leading-relaxed">Add a few clothes you already own. A top and a bottom is enough to start. ATE picks the new pieces to buy that go with them.</p>
            </div>
            <Button variant="brand" className="mt-3 w-full sm:mt-0 sm:w-auto sm:shrink-0 lg:mt-6 lg:w-auto" onClick={() => setAddOpen(true)}>
              Add clothing items ↗
            </Button>
          </div>
          <div className="h-[300px] sm:h-[400px] lg:absolute lg:inset-0 lg:h-auto">
            <WardrobeGallery items={sampleWardrobe} showTitles />
          </div>
        </div>
      </Container>

      <Container className="space-y-20 pb-16 lg:space-y-32 lg:pb-24">
        <section className="space-y-8">
          <SectionLabel note="Example from the sample wardrobe below">Your top 3 picks</SectionLabel>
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
          Add clothing items
        </Button>
      </BottomBar>
    </div>
  )
}
