import gsap from "gsap"
import { useEffect, useRef, useState } from "react"

import { BRAND } from "@/brand"
import { BrandLetters } from "@/components/layout/BrandLetters"
import { cardBg, placeholderImage } from "@/lib/placeholder"
import { SPLASH_EXIT, SPLASH_ON, stampSplash } from "@/lib/splash"
import { useBump } from "@/lib/useBump"
import type { Category } from "@/types"

// The intro acts out what ATE does: three reels (top, bottom, shoes) spin through garments while the outfit counter races up,
// then lock one by one onto a winning outfit. The tagline is stamped on, word by word, and the curtain closes to a slit.

const OUTFITS = 48

type Reel = { category: Category; colours: string[]; win: string }
const REELS: Reel[] = [
  { category: "top", colours: ["navy", "black", "beige", "grey", "olive", "cream", "denim blue"], win: "white" },
  { category: "bottom", colours: ["denim blue", "grey", "black", "navy", "olive", "white", "brown"], win: "beige" },
  { category: "shoes", colours: ["white", "black", "grey", "navy", "olive", "beige", "cream"], win: "brown" },
]

// Every reel is: the spinning garments, the winner, then the winner again so a springy stop can overshoot onto the same tile.
const strip = (r: Reel) => [...r.colours, r.win, r.win]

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
      const words = q("[data-word]")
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
      gsap.set(words, { opacity: 0 })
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

      // The stamp: every word slams in big and settles, with a red flash and a small shake of the stage each time.
      const stampAt = 0.4 + 2 * 0.3 + 1.0 + 0.6 + 0.25
      words.forEach((w, i) => {
        const t = stampAt + i * 0.22
        main
          .fromTo(w, { opacity: 0, scale: 2.4, rotation: i % 2 ? 4 : -4 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.32, ease: "expo.out" }, t)
          .fromTo(flash, { opacity: 0.28 }, { opacity: 0, duration: 0.35, ease: "power2.out" }, t)
          .fromTo(stage, { x: i % 2 ? -7 : 7, y: 3 }, { x: 0, y: 0, duration: 0.3, ease: "elastic.out(1.2, 0.3)" }, t)
      })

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
      aria-label={`Loading ${BRAND.name}. ${BRAND.tagline}`}
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-background will-change-[clip-path]"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 size-[130vmax] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(192,57,43,0.2),rgba(143,36,24,0.07)_45%,transparent_70%)]"
      />
      <div data-flash aria-hidden className="pointer-events-none absolute inset-0 bg-brand opacity-0 mix-blend-screen" />

      <div data-stage className="relative flex w-full flex-col items-center px-5 text-center">
        <p aria-hidden className="text-[clamp(64px,17vw,170px)] leading-none">
          <BrandLetters ref={letters} text={BRAND.name} className="inline-block font-brand tracking-tight" />
        </p>

        <div aria-hidden className="mt-[clamp(18px,4vw,44px)] flex gap-[clamp(8px,2vw,22px)]">
          {REELS.map((r, i) => (
            <div key={r.category} data-tile className="size-[clamp(78px,22vw,200px)] overflow-hidden rounded-[clamp(18px,4.5vw,36px)] bg-surface [transform:translateZ(0)]">
              <div data-reel className="flex w-full flex-col will-change-transform" style={{ height: `${strip(r).length * 100}%` }}>
                {strip(r).map((c, k) => (
                  <div key={`${i}-${k}`} className="grid min-h-0 flex-1 place-items-center" style={{ backgroundColor: cardBg(c) }}>
                    <img src={placeholderImage(r.category, c)} alt="" draggable={false} className="size-[74%] object-contain" />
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

        <p className="mt-[clamp(18px,3.4vw,40px)] flex flex-wrap justify-center gap-x-[0.3em] text-[clamp(30px,min(10.5vw,9vh),96px)] leading-[1.02] font-extrabold tracking-[-0.04em] uppercase">
          {BRAND.tagline.split(" ").map((w, i) => (
            <span key={i} className="contents">
              <span data-word style={{ animationDelay: `${0.4 + i * 0.25}s` }} className="text-silver-gradient inline-block">
                {w}
              </span>
              {i === 1 && <span aria-hidden className="h-0 basis-full" />}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
