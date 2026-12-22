// ATE mark: a staple holding one piece. The U is the staple; the dot is the one piece it holds.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={`text-brand ${className ?? ""}`}>
      <path d="M13 8H6v26h28V8h-7" fill="none" stroke="currentColor" strokeWidth="5.5" strokeLinecap="square" strokeLinejoin="miter" />
      <circle cx="20" cy="21" r="5.5" fill="var(--sand)" />
    </svg>
  )
}
