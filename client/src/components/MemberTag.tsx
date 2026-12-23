import { motion, useReducedMotion } from "motion/react"

import { UserAvatar } from "@/components/UserAvatar"
import { cn } from "@/lib/utils"

interface Props {
  name: string
  number: string
  stats: [value: string | number, label: string][]
  className?: string
}

// The member's own price tag: the same cut as the tags on the navbar, with a tear-off line and a barcode.
export function MemberTag({ name, number, stats, className }: Props) {
  const still = useReducedMotion()
  return (
    // It swings once from its hole. The shadow sits out here because the cut corners would clip it.
    <motion.div initial={still ? false : { rotate: -7 }} animate={{ rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 11 }} className={cn("origin-top drop-shadow-[0_18px_28px_rgb(0_0_0/0.6)]", className)}>
      <div className="overflow-hidden rounded-b-2xl bg-white text-black [clip-path:polygon(50%_0,100%_34px,100%_100%,0_100%,0_34px)]">
        <div className="bg-gradient-to-br from-[#d9604f] via-brand to-brand-deep px-4 pt-3 pb-4 text-white">
          <span aria-hidden className="mx-auto block size-3 rounded-full bg-background ring-2 ring-white/60" />
          <div className="mt-4 flex items-center gap-3">
            <span className="shrink-0 -rotate-6 rounded-2xl bg-white p-1">
              <UserAvatar size={48} name={name} />
            </span>
            <div className="min-w-0 text-left">
              <h1 className="display truncate text-[28px]">{name}</h1>
              <p className="text-[11px] font-bold tracking-[0.18em] text-white/80 uppercase">ATE member</p>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-3 py-3 text-center">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-[11px] font-semibold text-neutral-600">{label}</dt>
              <dd className="display text-[26px] text-brand tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>

        {/* The tear line, with a bite out of each side. */}
        <div aria-hidden className="relative h-4">
          <span className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-black/20" />
          <span className="absolute top-0 -left-2 size-4 rounded-full bg-background" />
          <span className="absolute top-0 -right-2 size-4 rounded-full bg-background" />
        </div>

        <div aria-hidden className="flex items-end justify-between gap-3 px-4 pt-1 pb-3">
          <span className="h-6 flex-1 bg-[repeating-linear-gradient(90deg,#000_0_2px,transparent_2px_4px,#000_4px_5px,transparent_5px_9px,#000_9px_12px,transparent_12px_14px)]" />
          <span className="text-[11px] font-bold tabular-nums">No. {number}</span>
        </div>
      </div>
    </motion.div>
  )
}
