import type { Outfit } from "@/types"

// Fallback "why" line built from tags only (under 15 words). AI lines replace it later.
export function whyTemplate(o: Outfit): string {
  const when = o.occasions?.[0] ?? o.top.occasions[0] ?? "casual"
  return `${when[0].toUpperCase()}${when.slice(1)}: ${o.top.name.toLowerCase()}, ${o.bottom.name.toLowerCase()}, ${o.shoes.name.toLowerCase()}.`
}
