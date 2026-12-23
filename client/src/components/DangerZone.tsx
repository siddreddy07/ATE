import { Scissors } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

import { useUser } from "@/store/useUser"
import { useWardrobe } from "@/store/useWardrobe"

// Said one after another while the button fills: a last try at keeping you.
const PLEAS = ["Wait, really?", "Your clothes will miss you…", "No more missing pieces for you?", "Last chance! Let go to stay."]
const HOLD_MS = 3000

// Delete account. You hold the button while it fills, so one stray tap can't do it; letting go cancels.
export function DangerZone() {
  const [holding, setHolding] = useState(false)
  const logOut = useUser((s) => s.logOut)
  const setItems = useWardrobe((s) => s.setItems)
  const setResult = useWardrobe((s) => s.setResult)

  const [plea, setPlea] = useState(0)
  const stop = () => {
    setHolding(false)
    setPlea(0)
  }

  useEffect(() => {
    if (!holding) return
    const next = setInterval(() => setPlea((n) => Math.min(n + 1, PLEAS.length - 1)), HOLD_MS / PLEAS.length)
    return () => clearInterval(next)
  }, [holding])
  const remove = () => {
    setItems([])
    setResult(null)
    logOut()
    toast("Account deleted. Your wardrobe is cleared.")
  }

  return (
    <section aria-labelledby="danger" className="max-w-md overflow-hidden rounded-2xl border border-brand/50 text-left">
      {/* Caution tape. */}
      <span aria-hidden className="block h-3 bg-[repeating-linear-gradient(-45deg,var(--brand)_0_12px,#111_12px_24px)]" />
      <div className="space-y-3 p-4">
        <h2 id="danger" className="display text-[24px] text-brand">
          Danger zone
        </h2>
        <p className="text-[14px] leading-snug text-muted-foreground">Deleting your account removes your clothes and style choices. There is no undo.</p>
        <button
          type="button"
          onPointerDown={() => setHolding(true)}
          onPointerUp={stop}
          onPointerLeave={stop}
          onPointerCancel={stop}
          onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !e.repeat && setHolding(true)}
          onKeyUp={stop}
          onBlur={stop}
          onContextMenu={(e) => e.preventDefault()}
          className="relative min-h-12 w-full touch-none overflow-hidden rounded-full border-2 border-dashed border-brand text-[15px] font-bold select-none"
        >
          <span
            aria-hidden
            onTransitionEnd={() => holding && remove()}
            className={`absolute inset-0 bg-brand transition-[clip-path] ${holding ? "duration-[3000ms] ease-linear [clip-path:inset(0_0_0_0)]" : "duration-200 ease-out [clip-path:inset(0_100%_0_0)]"}`}
          />
          <span aria-live="polite" className="relative flex items-center justify-center gap-2 px-3">
            <Scissors className="size-4" aria-hidden />
            {holding ? PLEAS[plea] : "Hold to delete account"}
          </span>
        </button>
      </div>
    </section>
  )
}
