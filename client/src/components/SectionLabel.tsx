import type { ReactNode } from "react"

// Section title in the brand font, with an optional note beside it.
export function SectionLabel({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h2 className="font-brand text-brand-flat text-[19px] leading-[1.15] tracking-[0.02em] sm:text-[23px] lg:text-[28px]">{children}</h2>
      {note && <p className="mono text-muted-foreground">{note}</p>}
    </div>
  )
}
