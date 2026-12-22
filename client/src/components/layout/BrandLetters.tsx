import { forwardRef } from "react"

// The wordmark split into letters so each one can bump in turn. Each letter carries its own gradient, gloss and 3D depth
// (background-clip text does not inherit), and its shine sweep is offset so the glint travels along the word.
export const BrandLetters = forwardRef<HTMLSpanElement, { text: string; className?: string }>(function BrandLetters({ text, className }, ref) {
  return (
    <span ref={ref} className={className}>
      {Array.from(text).map((ch, i) => (
        <span key={i} aria-hidden style={{ animationDelay: `${1 + i * 0.18}s` }} className="text-brand-gradient inline-block">
          {ch}
        </span>
      ))}
    </span>
  )
})
