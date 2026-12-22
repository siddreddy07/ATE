import { useMemo } from "react"

import CircularGallery from "@/components/CircularGallery"
import { cardBg, placeholderCard } from "@/lib/placeholder"
import type { Item } from "@/types"

// The one gallery used everywhere a wardrobe is shown (sample on Home, yours on Result).
// Stand-in SVGs get a colour card; real uploaded photos are shown as they are.
// Names under the cards are off by default (an upload's name is just its file name).
export function WardrobeGallery({ items, showTitles = false }: { items: Item[]; showTitles?: boolean }) {
  const galleryItems = useMemo(
    () =>
      items.map((it) => ({
        image: it.image_url.startsWith("data:image/svg") ? placeholderCard(it.category, it.colour, cardBg(it.colour)) : it.image_url,
        text: showTitles ? it.name : undefined,
        alt: it.name,
        description: `${it.colour}, ${it.fit}. Formality ${it.formality} of 5.`,
      })),
    [items, showTitles],
  )
  return (
    <CircularGallery
      items={galleryItems}
      showTitles={showTitles}
      textColor="#ffffff"
      font='500 28px "Barlow Semi Condensed"'
      bend={2.5}
      itemSize={0.8}
      borderRadius={0.08}
      fadeEdges={0}
      shadow={0.4}
      autoScroll={0.35}
      scrollEase={0.06}
    />
  )
}
