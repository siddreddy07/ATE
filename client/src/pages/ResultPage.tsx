import { useEffect, useState } from "react"
import { Link } from "react-router"

import { BottomBar } from "@/components/layout/BottomBar"
import { Container } from "@/components/layout/Container"
import { PickResult } from "@/components/PickResult"
import { SectionLabel } from "@/components/SectionLabel"
import { EmptyState } from "@/components/states/EmptyState"
import { ErrorState } from "@/components/states/ErrorState"
import { LoadingState } from "@/components/states/LoadingState"
import { WardrobeGallery } from "@/components/WardrobeGallery"
import { ResultHeadline } from "@/components/ResultHeadline"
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

  const back = (
    <BottomBar>
      <Button size="lg" variant="outline" className="w-full" onClick={() => setAddOpen(true)}>
        Add or edit clothes
      </Button>
    </BottomBar>
  )

  if (items.length === 0) {
    return (
      <Container className="py-10">
        <EmptyState
          action={
            <Button size="lg" onClick={() => setAddOpen(true)}>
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
        <ErrorState message="We couldn't work out your one buy." onRetry={retry} />
        {back}
      </Container>
    )
  }
  if (!result) {
    return (
      <Container>
        <LoadingState />
      </Container>
    )
  }

  const picks = result.picks
  const best = picks[selected] ?? picks[0]

  return (
    <>
      {best ? (
        <ResultHeadline key={best.item.id} pick={best} count={items.length} onEdit={() => setAddOpen(true)} />
      ) : null}
      <Container className="space-y-12 pb-16 lg:space-y-16 lg:pb-24">
        {best ? (
          <section className="space-y-5">
            <SectionLabel>Your picks</SectionLabel>
            <PickResult picks={picks} selected={selected} onSelect={setSelected} />
          </section>
        ) : (
          <EmptyState message="No piece adds new outfits yet. Try adding more clothes." />
        )}

        <section className="space-y-6">
          <SectionLabel note={`${items.length} of 8 pieces`}>Your wardrobe</SectionLabel>
          <div className="relative h-[380px] overflow-hidden rounded-[32px] bg-panel lg:h-[520px]">
            <WardrobeGallery items={items} />
          </div>
          <div className="hidden gap-3 lg:flex">
            <Button variant="outline" size="lg" onClick={() => setAddOpen(true)}>
              Add or edit clothes
            </Button>
            <Button variant="outline" size="lg" render={<Link to="/staples" />}>
              All staples
            </Button>
          </div>
        </section>
      </Container>
      {back}
    </>
  )
}
