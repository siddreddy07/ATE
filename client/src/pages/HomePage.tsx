import { useEffect, useState } from "react"

import { ClosetRail } from "@/components/ClosetRail"
import { CrewStrip } from "@/components/CrewStrip"
import { Hero } from "@/components/Hero"
import { HowItWorks } from "@/components/HowItWorks"
import { Container } from "@/components/layout/Container"
import { PickResult } from "@/components/PickResult"
import { Reveal } from "@/components/Reveal"
import { SectionLabel } from "@/components/SectionLabel"
import { sampleRecommendation, sampleWardrobe } from "@/data/fixtures"
import { pingServer } from "@/lib/api"
import { useWardrobe } from "@/store/useWardrobe"

export default function HomePage() {
  // Wake a sleeping server; the page itself never waits on it.
  useEffect(() => {
    void pingServer()
  }, [])

  const setAddOpen = useWardrobe((s) => s.setAddOpen)
  const [selected, setSelected] = useState(0)
  const { picks } = sampleRecommendation
  const top = picks[0]

  return (
    <>
      {top && <Hero pick={top} wardrobe={sampleWardrobe} onAdd={() => setAddOpen(true)} />}

      <Container className="space-y-16 py-16 lg:space-y-28 lg:py-28">
        <Reveal>
          <section className="space-y-6">
            <SectionLabel note={`${sampleWardrobe.length} pieces`}>The sample wardrobe</SectionLabel>
            <ClosetRail items={sampleWardrobe} />
          </section>
        </Reveal>

        <Reveal>
          <section className="mx-auto max-w-3xl space-y-6">
            <SectionLabel note="From the sample wardrobe">Your top 3 picks</SectionLabel>
            <PickResult picks={picks} selected={selected} onSelect={setSelected} />
          </section>
        </Reveal>

        <Reveal>
          <CrewStrip />
        </Reveal>
        <Reveal>
          <HowItWorks />
        </Reveal>
      </Container>
    </>
  )
}
