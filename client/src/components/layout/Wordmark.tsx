import { Link } from "react-router"

import { BRAND } from "@/brand"
import { LogoMark } from "@/components/layout/Logo"

// Mark plus a heavy, tightly set wordmark.
export function Wordmark() {
  return (
    <Link to="/" className="flex min-h-11 items-center gap-2" aria-label={`${BRAND.name}, home`}>
      <LogoMark className="size-7 lg:size-8" />
      <span className="text-[24px] leading-none font-extrabold tracking-[-0.045em] uppercase lg:text-[28px]">{BRAND.name}</span>
    </Link>
  )
}
