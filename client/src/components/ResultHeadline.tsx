import { InlineCap } from "@/components/InlineCap"
import { Button } from "@/components/ui/button"
import type { Pick } from "@/types"

interface Props {
  pick: Pick
  count: number // pieces in the wardrobe
  onEdit: () => void
}

// "Buy the [photo] olive overshirt. [4] new outfits." The number is the engine's value.
export function ResultHeadline({ pick, count, onEdit }: Props) {
  return (
    <section className="px-4 pt-12 pb-14 text-center lg:pt-20 lg:pb-24">
      <h1 className="mx-auto max-w-6xl text-[36px] leading-[1.12] tracking-tight uppercase lg:text-[88px] lg:leading-[1.05]">
        <span className="block">
          Buy the <InlineCap src={pick.item.image_url} colour={pick.item.colour} alt={pick.item.name} /> {pick.item.name}.
        </span>
        <span className="block">
          <span className="inline-block rounded-full bg-ink px-[0.28em] text-background tabular-nums">{pick.adds}</span> new outfits.
        </span>
      </h1>
      <div className="mt-8 flex flex-col items-center gap-4 lg:mt-12">
        <p className="mono text-muted-foreground">{`Based on your ${count} ${count === 1 ? "piece" : "pieces"}.`}</p>
        <Button size="lg" variant="outline" className="hidden lg:inline-flex" onClick={onEdit}>
          Edit my clothes ↗
        </Button>
      </div>
    </section>
  )
}
