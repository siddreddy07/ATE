import { isCutout } from "@/lib/photo"
import { cn } from "@/lib/utils"

// One piece of clothing, floating with no card behind it. Our photos are cut-outs with a sticker edge;
// a user's own upload keeps its background and gets the same white edge as a border.
export function Garment({ src, alt = "", className }: { src: string; alt?: string; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={cn("size-full drop-shadow-[0_10px_18px_rgb(0_0_0/0.55)]", isCutout(src) ? "object-contain" : "rounded-xl border-4 border-white object-cover", className)}
    />
  )
}
