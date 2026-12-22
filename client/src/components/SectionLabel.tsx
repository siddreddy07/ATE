import type { ReactNode } from "react"

// Section title in the brand font and colour (sentence case) with a hairline under it, and an optional note on the right.
export function SectionLabel({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b pb-3">
      <h2 className="font-brand text-brand-flat text-[19px] leading-[1.15] tracking-[0.02em] sm:text-[23px] lg:text-[28px]">{children}</h2>
      {note && <p className="mono hidden text-muted-foreground sm:block">{note}</p>}
    </div>
  )
}
