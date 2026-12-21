import type { Outfit } from "@/types"

// Fallback "why" line built from tags only (under 15 words). AI lines replace it later.
export function whyTemplate(o: Outfit): string {
  const base = `${o.top.colour} ${o.top.category} and ${o.bottom.colour} ${o.bottom.category} on ${o.shoes.colour} shoes`
  return `${base[0].toUpperCase()}${base.slice(1)} share a ${o.top.occasions[0] ?? "casual"} feel.`
}
