import gsap from "gsap"
import { useEffect, useRef, useState } from "react"

import { BRAND } from "@/brand"
import { BrandLetters } from "@/components/layout/BrandLetters"
import { photo } from "@/lib/photo"
import { SPLASH_EXIT, SPLASH_ON, stampSplash } from "@/lib/splash"
import { useBump } from "@/lib/useBump"

// The intro acts out what ATE does: three reels (top, bottom, shoes) spin through garments while the outfit counter races up,
// then lock one by one onto a winning outfit. The curtain then closes to a slit.

const OUTFITS = 48

type Reel = { ids: string[]; win: string }
const REELS: Reel[] = [
  { ids: ["s2", "c8", "c7", "c9", "c8", "s2", "c7"], win: "s1" },
  { ids: ["s3", "c5", "s4", "c6", "s3", "c5", "s4"], win: "c4" },
  { ids: ["s5", "c2", "c3", "s5", "c2", "c3", "s5"], win: "c1" },
]

// Every reel is: the spinning garments, the winner, then the winner again so a springy stop can overshoot onto the same tile.
const strip = (r: Reel) => [...r.ids, r.win, r.win]

export function Splash() {
  const [open, setOpen] = useState(SPLASH_ON)
  const root = useRef<HTMLDivElement>(null)
  const letters = useRef<HTMLSpanElement>(null)
  useBump(letters, { delay: 0.2, stagger: 0.15, drop: 50 })

  useEffect(() => {
    const el = root.current
    if (!open || !el) return
    stampSplash()
    document.documentElement.style.overflow = "hidden"
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let finished = false

    const finish = () => {
      if (finished) return
      finished = true
      document.documentElement.style.overflow = ""
      setOpen(false)
    }

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el)
      const count = q("[data-count]")[0]
      const reels = q("[data-reel]")
      const tiles = q("[data-tile]")
      const flash = q("[data-flash]")[0]
      const stage = q("[data-stage]")[0]

      // How far each strip travels to land on the winner (second-to-last tile).
      const land = (i: number) => -(100 * (strip(REELS[i]).length - 2)) / strip(REELS[i]).length

      const exit = gsap.timeline({ paused: true, onComplete: finish })
      exit
        .to(stage, { y: -24, opacity: 0, duration: 0.4, ease: "power2.in" }, 0)
        .to(el, { clipPath: "inset(50% 0% 50% 0%)", duration: SPLASH_EXIT, ease: "power4.inOut" }, 0.25)

      if (reduced) {
        reels.forEach((r, i) => gsap.set(r, { yPercent: land(i) }))
        count.textContent = String(OUTFITS)
        gsap.delayedCall(1.3, () => exit.timeScale(3).play())
        return
      }

      const counter = { n: 0 }
      gsap.set(flash, { opacity: 0 })
      gsap.set(tiles, { filter: "blur(0px)" })

      const main = gsap.timeline({ onComplete: () => void exit.play() })
      main.to(counter, { n: OUTFITS, duration: 2.1, ease: "power2.out", snap: { n: 1 }, onUpdate: () => void (count.textContent = String(counter.n)) }, 0.4)

      // The reels spin up, blurred, and each one stops a beat after the one before it, with a small spring as it locks.
      reels.forEach((reel, i) => {
        const at = 0.4 + i * 0.3
        const dur = 1.0 + i * 0.3
        main
          .fromTo(reel, { yPercent: 0 }, { yPercent: land(i), duration: dur, ease: "back.out(1.15)", force3D: true }, at)
          .fromTo(tiles[i], { filter: "blur(5px)" }, { filter: "blur(0px)", duration: 0.35, ease: "power1.out" }, at + dur - 0.35)
        // The click: the finished tile pops a little.
        main.fromTo(tiles[i], { scale: 1 }, { scale: 1.07, duration: 0.14, yoyo: true, repeat: 1, ease: "power2.out" }, at + dur - 0.05)
      })

      // Once the last reel has locked: one red flash and a small shake, a short hold, then the curtain.
      const lockedAt = 0.4 + 2 * 0.3 + 1.0 + 0.6 + 0.25
      main
        .fromTo(flash, { opacity: 0.28 }, { opacity: 0, duration: 0.45, ease: "power2.out" }, lockedAt)
        .fromTo(stage, { x: 7, y: 3 }, { x: 0, y: 0, duration: 0.3, ease: "elastic.out(1.2, 0.3)" }, lockedAt)

      const skip = () => {
        main.kill()
        exit.play()
      }
      el.addEventListener("pointerdown", skip, { once: true })
      window.addEventListener("keydown", skip, { once: true })
    }, el)

    return () => {
      ctx.revert()
      document.documentElement.style.overflow = ""
    }
  }, [open])

  if (!open) return null

  return (
    <div
      ref={root}
      role="status"
      aria-label={`Loading ${BRAND.name}`}
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-background will-change-[clip-path]"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div data-flash aria-hidden className="pointer-events-none absolute inset-0 bg-brand opacity-0 mix-blend-screen" />

      <div data-stage className="relative flex w-full flex-col items-center px-5 text-center">
        <p aria-hidden className="text-[clamp(64px,17vw,170px)] leading-none">
          <BrandLetters ref={letters} text={BRAND.name} className="inline-block font-brand tracking-tight" />
        </p>

        <div aria-hidden className="mt-[clamp(18px,4vw,44px)] flex gap-[clamp(8px,2vw,22px)]">
          {REELS.map((r, i) => (
            <div key={r.win} data-tile className="aspect-[4/5] w-[clamp(92px,27vw,220px)] overflow-hidden [transform:translateZ(0)]">
              <div data-reel className="flex w-full flex-col will-change-transform" style={{ height: `${strip(r).length * 100}%` }}>
                {strip(r).map((id, k) => (
                  <div key={`${i}-${k}`} className="relative min-h-0 flex-1">
                    <img src={photo(id)} alt="" draggable={false} className="absolute inset-0 size-full object-contain p-1" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p aria-hidden className="mt-4 text-[clamp(13px,2.6vw,20px)] text-muted-foreground tabular-nums">
          <span data-count className="text-foreground">
            0
          </span>{" "}
          outfits and counting
        </p>

      </div>
    </div>
  )
}
