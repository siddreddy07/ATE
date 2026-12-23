import { motion, useReducedMotion } from "motion/react"

import { BRAND } from "@/brand"
import { cn } from "@/lib/utils"

interface Props {
  label?: string
  className?: string // sizing: give it a height (min-h-svh) or a letter size (text-[48px]) to fit where it goes
}

const FILL = { duration: 1.8, repeat: Infinity, repeatType: "reverse" as const, ease: "easeInOut" as const }

// The loading state anywhere in the app: a faint wordmark that fills with red while a light glides across it.
export function AteLoader({ label = "Loading", className }: Props) {
  const still = useReducedMotion() // reduced motion: already filled, only breathing
  return (
    <div role="status" aria-live="polite" className={cn("flex flex-col items-center justify-center gap-4 py-16 text-[clamp(56px,14vw,128px)]", className)}>
      {/* Three copies stacked in one spot: the ghost, the fill and the gloss. */}
      <span aria-hidden className="font-brand grid leading-[1.15] tracking-[0.04em] uppercase opacity-75 select-none [&>span]:col-start-1 [&>span]:row-start-1">
        <span className="text-ink/10">{BRAND.name}</span>
        <motion.span
          className="bg-gradient-to-b from-[#e0786b] via-brand to-brand-deep bg-clip-text text-transparent"
          animate={still ? { opacity: [0.5, 1, 0.5] } : { clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] }}
          transition={still ? { duration: 1.6, repeat: Infinity } : FILL}
        >
          {BRAND.name}
        </motion.span>
        {!still && (
          <motion.span
            className="bg-[linear-gradient(105deg,transparent_40%,rgb(255_255_255/0.55)_50%,transparent_60%)] bg-[length:250%_100%] bg-clip-text text-transparent"
            animate={{ backgroundPosition: ["100% 0%", "0% 0%"] }}
            transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 0.3, ease: "easeInOut" }}
          >
            {BRAND.name}
          </motion.span>
        )}
      </span>
      <span className="text-[15px] font-semibold text-muted-foreground">{label}</span>
    </div>
  )
}
