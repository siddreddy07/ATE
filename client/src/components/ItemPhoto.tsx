import { Garment } from "@/components/Garment"
import { cn } from "@/lib/utils"

interface Props {
  src: string
  alt: string
  ratio?: "square" | "portrait"
  className?: string
}

// A garment in a fixed frame so rows line up. The frame itself is invisible.
export function ItemPhoto({ src, alt, ratio = "square", className }: Props) {
  return (
    <div className={cn("p-1", ratio === "portrait" ? "aspect-[4/5]" : "aspect-square", className)}>
      <Garment src={src} alt={alt} />
    </div>
  )
}
