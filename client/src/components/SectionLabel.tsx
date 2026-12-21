import type { ReactNode } from "react"

// Plain section title with a hairline under it, and an optional note on the right.
export function SectionLabel({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b pb-3">
      <h2 className="text-[26px] leading-none tracking-tight uppercase lg:text-[34px]">{children}</h2>
      {note && <p className="mono hidden text-muted-foreground sm:block">{note}</p>}
    </div>
  )
}
