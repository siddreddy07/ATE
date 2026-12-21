import { cardBg } from "@/lib/placeholder"

// A rounded photo set inside a line of headline text. It is sized in em so it scales with the text.
export function InlineCap({ src, colour, alt = "" }: { src: string; colour: string; alt?: string }) {
  return (
    <span className="inline-block h-[0.78em] w-[1.5em] overflow-hidden rounded-full align-[-0.07em]" style={{ backgroundColor: cardBg(colour) }}>
      <img src={src} alt={alt} className="size-full object-contain p-[0.06em]" />
    </span>
  )
}
