import { BRAND } from "@/brand"
import { InlineCap } from "@/components/InlineCap"
import { Button } from "@/components/ui/button"
import type { Pick } from "@/types"

interface Props {
  pick: Pick
  onEdit: () => void
}

// "Buy the [photo] olive overshirt. [4] new outfits." The number is the engine's value.
export function ResultHeadline({ pick, onEdit }: Props) {
  // Examples of the user's own clothes that work with the new piece, taken from the outfits that prove it.
  const own = [...new Map(pick.outfits.flatMap((o) => [o.top, o.bottom, o.shoes]).filter((p) => p.id !== pick.item.id && p.source !== "catalog").map((p) => [p.id, p.name])).values()].slice(0, 3)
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
      <p className="text-silver-gradient mt-6 inline-block text-[24px] leading-none font-bold tracking-tight sm:text-[32px] lg:mt-10 lg:text-[48px]">{BRAND.tagline}</p>
      <div className="mt-5 flex flex-col items-center gap-4 lg:mt-8">
        <p className="mono text-muted-foreground">{own.length ? `New piece to buy. It works with your ${own.map((n) => n.toLowerCase()).join(", ")}.` : "New piece to buy, based on the clothes you already own."}</p>
        <Button size="lg" variant="outline" className="hidden lg:inline-flex" onClick={onEdit}>
          Edit my clothes ↗
        </Button>
      </div>
    </section>
  )
}
