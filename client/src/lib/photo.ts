// Garment cut-outs live in public/garments, named by item id. Their licences are in public/garments/CREDITS.md.
export const photo = (id: string) => `/garments/${id}.webp`
export const isCutout = (src: string) => src.startsWith("/garments/")
