import { useRef } from "react"
import { Link } from "react-router"

import { BRAND } from "@/brand"
import { BrandLetters } from "@/components/layout/BrandLetters"
import { SPLASH_EXIT, SPLASH_HOLD, SPLASH_ON } from "@/lib/splash"
import { useBump } from "@/lib/useBump"

// Wordmark only for now (the logo mark is parked in Logo.tsx).
export function Wordmark() {
  const mark = useRef<HTMLSpanElement>(null)
  // With the intro on, the navbar mark bumps in just as the curtain lifts off it.
  useBump(mark, { delay: SPLASH_ON ? SPLASH_HOLD + SPLASH_EXIT * 0.5 : 0.15, stagger: 0.12 })
  return (
    <Link to="/" className="flex min-h-11 items-center gap-2" aria-label={`${BRAND.name}, home`}>
      <BrandLetters ref={mark} text={BRAND.name} className="inline-block font-brand text-[26px] leading-none tracking-[0.04em] uppercase lg:text-[32px]" />
    </Link>
  )
}
