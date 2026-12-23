import type { ReactNode } from "react"

import { Reveal } from "@/components/Reveal"

// The heading at the top of a plain page: big, left-aligned, with an optional line under it.
export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Reveal>
    <header className="py-10 lg:py-16">
      <h1 className="display text-[clamp(56px,16vw,128px)]">{title}</h1>
      {children && <p className="mt-4 max-w-[48ch] text-[18px] leading-snug text-muted-foreground">{children}</p>}
    </header>
    </Reveal>
  )
}
