import gsap from "gsap"
import { useEffect, useRef } from "react"

import { cardBg } from "@/lib/placeholder"

export type CapItem = { src: string; colour: string }

// InlineCap that keeps cycling through garments: a vertical reel slides up one slide at a time, then loops without a visible jump.
// Only transforms are animated (GPU, no layout), the reel has one extra copy of the first slide at the end so the loop is seamless.
export function RotatingCap({ items, interval = 2.4, startDelay = 1.2 }: { items: CapItem[]; interval?: number; startDelay?: number }) {
  const reel = useRef<HTMLSpanElement>(null)
  const slides = [...items, items[0]]

  useEffect(() => {
    const el = reel.current
    if (!el || items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const step = 100 / slides.length
    let index = 0
    let timer: gsap.core.Tween | undefined

    const ctx = gsap.context(() => {
      gsap.set(el, { yPercent: 0, force3D: true })
      const next = () => {
        index += 1
        gsap.to(el, {
          yPercent: -step * index,
          duration: 0.85,
          ease: "power3.inOut",
          onComplete: () => {
            // Landed on the copy of slide 0: snap back to the real one, unnoticeable because they look identical.
            if (index === items.length) {
              index = 0
              gsap.set(el, { yPercent: 0 })
            }
          },
        })
      }
      // The repeating call is created after the context body returns, so it is tracked by hand and killed on cleanup.
      timer = gsap.delayedCall(startDelay, function tick() {
        next()
        timer = gsap.delayedCall(interval, tick)
      })
    }, el)

    return () => {
      timer?.kill()
      gsap.killTweensOf(el)
      ctx.revert()
    }
  }, [items.length, interval, startDelay, slides.length])

  return (
    <span className="relative inline-block h-[0.78em] w-[1.5em] overflow-hidden rounded-full align-[-0.07em] [transform:translateZ(0)]">
      <span ref={reel} className="flex w-full flex-col will-change-transform" style={{ height: `${slides.length * 100}%` }}>
        {slides.map((it, i) => (
          <span key={i} className="block min-h-0 flex-1" style={{ backgroundColor: cardBg(it.colour) }}>
            <img src={it.src} alt="" draggable={false} className="size-full object-contain p-[0.06em]" />
          </span>
        ))}
      </span>
    </span>
  )
}
