import { useEffect, useState } from "react"
import { Link } from "react-router"

import { DressMe } from "@/components/DressMe"
import { Container } from "@/components/layout/Container"
import { PickResult } from "@/components/PickResult"
import { Reveal } from "@/components/Reveal"
import { SectionLabel } from "@/components/SectionLabel"
import { EmptyState } from "@/components/states/EmptyState"
import { ErrorState } from "@/components/states/ErrorState"
import { AteLoader } from "@/components/states/AteLoader"
import { ItemTile } from "@/components/ItemTile"
import { ResultHeadline } from "@/components/ResultHeadline"
import { ResultNotes } from "@/components/ResultNotes"
import { Button } from "@/components/ui/button"
import { recommend } from "@/lib/api"
import { useWardrobe } from "@/store/useWardrobe"

export default function ResultPage() {
  const { sessionId, items, result, setResult, setAddOpen } = useWardrobe()
  const [selected, setSelected] = useState(0)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  // Items changing clears `result` in the store, which triggers a fresh fetch here.
  const needsFetch = items.length > 0 && result === null
  useEffect(() => {
    if (!needsFetch) return
    let cancelled = false
    recommend(sessionId, items)
      .then((r) => {
        if (cancelled) return
        setResult(r)
        setSelected(0)
        setFailed(false)
      })
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps -- refetch only when a change cleared the result, not on every item edit
  }, [needsFetch, sessionId, setResult, attempt])

  const retry = () => {
    setFailed(false)
    setAttempt((n) => n + 1)
  }

  if (items.length === 0) {
    return (
      <Container className="py-10">
        <EmptyState
          action={
            <Button size="lg" variant="brand" onClick={() => setAddOpen(true)}>
              Add clothes
            </Button>
          }
        />
      </Container>
    )
  }
  if (failed) {
    return (
      <Container>
        <ErrorState message="We couldn't find your missing piece." onRetry={retry} />
      </Container>
    )
  }
  if (!result) {
    return (
      <Container>
        <AteLoader label="Reading your clothes" className="min-h-[70svh]" />
      </Container>
    )
  }

  // Too few pieces to count outfits: dress them for an occasion instead.
  if (result.missing?.length) {
    return (
      <Container className="max-w-xl space-y-6 py-6 text-center">
        <h1 className="display text-[clamp(44px,12vw,72px)]">Where are you going?</h1>
        <p className="text-muted-foreground">Pick one and get a full look around what you own. Add a top and a bottom to see how many outfits each new piece unlocks.</p>
        <DressMe />
        <Button variant="outline" size="lg" onClick={() => setAddOpen(true)}>
          Add or edit clothes
        </Button>
      </Container>
    )
  }

  const picks = result.picks
  const best = picks[selected] ?? picks[0]

  return (
    <Container className="space-y-16 pt-1 pb-16 lg:space-y-28 lg:pt-6 lg:pb-28">
      {best ? (
        <Reveal>
        <section aria-label="Your top 3 picks" className="space-y-3">
          <SectionLabel>Your top 3 picks</SectionLabel>
          <PickResult picks={picks} selected={selected} onSelect={setSelected} headline={<ResultHeadline key={best.item._id} pick={best} />} notes={<ResultNotes pick={best} onEdit={() => setAddOpen(true)} />} />
        </section>
        </Reveal>
      ) : (
        <EmptyState message="None of the pieces we picked adds an outfit with your clothes yet. Try adding another item." />
      )}

        <Reveal>
        <section className="space-y-6">
          <SectionLabel note={`${items.length} of 8 pieces`}>Your wardrobe</SectionLabel>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {items.map((item) => (
              <li key={item._id} className="min-w-0">
                <ItemTile item={item} />
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="lg" onClick={() => setAddOpen(true)}>
              Add or edit clothes
            </Button>
            <Button variant="outline" size="lg" nativeButton={false} render={<Link to="/staples" />}>
              All staples
            </Button>
          </div>
        </section>
        </Reveal>
    </Container>
  )
}
