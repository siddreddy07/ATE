import type { ReactNode } from "react"

// The one primary action on phones and tablets: a compact pill floating above the page edge.
// It takes only its own height; there is no full-width strip. Hidden on desktop, where the same
// action lives in the page.
export function BottomBar({ children }: { children: ReactNode }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-20 flex justify-center lg:hidden">
      <div className="pointer-events-auto w-[min(calc(100vw-2rem),20rem)] [&>button]:h-12 [&>button]:w-full [&>button]:shadow-lg [&>button]:shadow-black/40">{children}</div>
    </div>
  )
}
