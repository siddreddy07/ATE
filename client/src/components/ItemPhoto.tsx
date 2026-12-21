import { cardBg } from "@/lib/placeholder"
import { cn } from "@/lib/utils"

interface Props {
  src: string
  alt: string
  colour: string // the garment colour; picks the card colour
  ratio?: "square" | "portrait"
  className?: string
}

// Flat colour-block card, one colour per garment colour, so the same piece looks the same everywhere.
export function ItemPhoto({ src, alt, colour, ratio = "square", className }: Props) {
  return (
    <div style={{ backgroundColor: cardBg(colour) }} className={cn("relative overflow-hidden rounded-[20px]", ratio === "portrait" ? "aspect-[3/4]" : "aspect-square", className)}>
      <img src={src} alt={alt} loading="lazy" className="absolute inset-[10%] size-[80%] object-contain" />
    </div>
  )
}
