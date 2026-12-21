import type { Category } from "@/types"

// Flat SVG stand-ins until real catalog images are picked (project.md rule).
export const COLOUR_HEX: Record<string, string> = {
  black: "#1c1c1c",
  white: "#d3d0c6",
  grey: "#9a9a96",
  navy: "#1f2c4a",
  beige: "#cdb894",
  cream: "#e6dbbf",
  brown: "#6b4a32",
  olive: "#6a6b3d",
  "denim blue": "#46628a",
  red: "#a33a2a",
  green: "#2f4b3a",
}

const SHAPES: Record<Category, (c: string) => string> = {
  top: (c) =>
    `<path d="M38 22l16-8c4 8 18 8 22 0l16 8 14 24-14 8v42H38V54l-14-8z" fill="${c}"/>`,
  bottom: (c) =>
    `<path d="M36 14h48l6 92H66L60 46l-6 60H30z" fill="${c}"/>`,
  shoes: (c) =>
    `<path d="M16 76c18 0 24-12 30-24l12 6c6 6 14 8 30 10 10 2 16 6 16 14v6H16z" fill="${c}"/>`,
  layer: (c) =>
    `<path d="M36 20l18-8 6 10 6-10 18 8 16 28-12 8v44H32V56L20 48z" fill="${c}"/>`,
}

// One soft pastel colour per garment colour, used on every garment card (gallery included).
// Chosen so each garment stands out from its card: pale garments get the deeper tones.
const CARD_BG: Record<string, string> = {
  black: "#bcd4e6",
  white: "#9b8fd0",
  grey: "#bfe0cf",
  navy: "#f2c1c1",
  "denim blue": "#d6cdee",
  beige: "#b9d3b4",
  cream: "#9b8fd0",
  brown: "#bcd4e6",
  olive: "#f2c1c1",
  red: "#bfe0cf",
  green: "#f2c1c1",
}
export const cardBg = (colour: string) => CARD_BG[colour] ?? "#d6cdee"

// The same garment centred on a flat colour card with real pixel size, for the WebGL gallery.
export function placeholderCard(category: Category, colour: string, bg = "#fff"): string {
  const fill = COLOUR_HEX[colour] ?? "#9a9a96"
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500"><rect width="400" height="500" fill="${bg}"/><g transform="translate(60 110) scale(2.33)">${SHAPES[category](fill)}</g></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export function placeholderImage(category: Category, colour: string): string {
  const fill = COLOUR_HEX[colour] ?? "#9a9a96"
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${SHAPES[category](fill)}</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
