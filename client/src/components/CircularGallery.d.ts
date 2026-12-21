import type { CSSProperties, ComponentType } from "react"

export interface GalleryItem {
  image: string
  text?: string
  description?: string
  alt?: string
}

interface Props {
  items?: GalleryItem[]
  bend?: number
  textColor?: string
  borderRadius?: number
  font?: string
  itemSize?: number
  itemAspect?: number
  gap?: number
  wave?: number
  fadeEdges?: number
  shadow?: number
  autoScroll?: number
  scrollEase?: number
  grayscale?: boolean
  showTitles?: boolean
  className?: string
  style?: CSSProperties
  onActiveChange?: (index: number) => void
}

declare const CircularGallery: ComponentType<Props>
export default CircularGallery
