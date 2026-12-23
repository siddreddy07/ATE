import { BRAND } from "@/brand"
import { Button } from "@/components/ui/button"
import type { Pick } from "@/types"

// What sits under the answer: which of your clothes it works with, the tagline, and a way back to your photos.
export function ResultNotes({ pick, onEdit }: { pick: Pick; onEdit: () => void }) {
  // Examples of the user's own clothes that work with the new piece, taken from the outfits that prove it.
  const own = [...new Map(pick.outfits.flatMap((o) => [o.top, o.bottom, o.shoes]).filter((p) => p._id !== pick.item._id && p.source !== "catalog").map((p) => [p._id, p.name])).values()].slice(0, 3)
  return (
    <div className="space-y-4 text-center lg:text-left">
      <p className="text-[16px] leading-snug text-muted-foreground">
        {own.length ? `New piece to buy. It works with your ${own.map((n) => n.toLowerCase()).join(", ")}.` : "New piece to buy, based on the clothes you already own."}
      </p>
      <p className="text-silver-gradient inline-block text-[24px] leading-none font-bold tracking-tight lg:text-[32px]">{BRAND.tagline}</p>
      <div>
        <Button size="lg" variant="outline" onClick={onEdit}>
          Edit my clothes
        </Button>
      </div>
    </div>
  )
}
