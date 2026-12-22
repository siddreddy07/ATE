import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useLayoutEffect, type RefObject } from "react"

gsap.registerPlugin(ScrollTrigger)

type BumpOptions = {
  /** Play when the container scrolls into view instead of on mount. */
  onScroll?: boolean
  /** How far each letter drops in from, in px. */
  drop?: number
  delay?: number
  /** Gap between one letter's bump and the next, in seconds. */
  stagger?: number
}

// The "bump", one letter at a time: each child of the container drops in small, slams past its size,
// squashes, then settles, a beat after the one before it. Plays once.
export function useBump(ref: RefObject<HTMLElement | null>, { onScroll = false, drop = 24, delay = 0, stagger = 0.14 }: BumpOptions = {}) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const letters = Array.from(el.children)
    if (letters.length === 0) return

    const ctx = gsap.context(() => {
      gsap.set(letters, { opacity: 0, y: drop, scale: 0.5, transformOrigin: "50% 100%" })
      const tl = gsap.timeline({ paused: true, delay, onComplete: () => void gsap.set(letters, { clearProps: "transform,opacity" }) })
      letters.forEach((letter, i) => {
        const at = i * stagger
        tl.to(letter, { opacity: 1, y: 0, scale: 1.2, duration: 0.32, ease: "power3.out" }, at)
          .to(letter, { scaleX: 1.08, scaleY: 0.86, duration: 0.1, ease: "power2.in" }, at + 0.32)
          .to(letter, { scaleX: 1, scaleY: 1, duration: 0.6, ease: "elastic.out(1.1, 0.35)" }, at + 0.42)
      })

      if (onScroll) {
        ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => tl.play() })
      } else {
        tl.play()
      }
    }, el)

    return () => ctx.revert()
  }, [ref, onScroll, drop, delay, stagger])
}
