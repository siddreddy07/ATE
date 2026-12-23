import type { ReactNode } from "react"

import { Garment } from "@/components/Garment"
import { Reveal } from "@/components/Reveal"
import { photo } from "@/lib/photo"

export function EmptyState({ message = "Add a few photos to start.", action }: { message?: string; action?: ReactNode }) {
  return (
    <Reveal>
    <div className="grid gap-8 py-12 lg:grid-cols-2 lg:items-center lg:py-20">
      <div>
        <p className="display max-w-[18ch] text-[34px] lg:text-[60px]">{message}</p>
        {action && <div className="mt-8">{action}</div>}
      </div>
      <div aria-hidden className="grid grid-cols-3 items-end gap-2">
        {["s1", "s3", "s5"].map((id, i) => (
          <span key={id} className={`block ${["aspect-[4/5] -rotate-12", "aspect-[3/5] rotate-3", "aspect-[4/5] rotate-12"][i]}`}>
            <Garment src={photo(id)} />
          </span>
        ))}
      </div>
    </div>
    </Reveal>
  )
}
