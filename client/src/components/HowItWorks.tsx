import gsap from "gsap"
import { useEffect, useRef, useState, type ReactNode } from "react"

import { SectionLabel } from "@/components/SectionLabel"
import { cardBg, placeholderImage } from "@/lib/placeholder"

const STEPS = [
  { title: "Add what you own", body: "Photograph a few pieces you own. A top and a bottom is enough to start. Photos are deleted after 24 hours." },
  { title: "Check the tags", body: "Set colour, fit, formality and occasions for each piece. You can change any tag any time." },
  { title: "Get your top 3", body: "ATE picks the new pieces to buy that work with the most of what you own, and shows your top 3." },
]

const STEP_SECONDS = 4.2

type Cat = "top" | "bottom" | "shoes"
const tile = (category: Cat, colour: string, size = "size-[clamp(72px,24vw,132px)]") => (
  <span data-pop style={{ backgroundColor: cardBg(colour) }} className={`grid ${size} place-items-center rounded-[22px]`}>
    <img src={placeholderImage(category, colour)} alt="" className="size-[72%] object-contain" />
  </span>
)

// Each scene is a tiny looping picture of its step. Its [data-pop] parts spring in when the scene appears.
const SCENES: ReactNode[] = [
  <div key="add" className="flex items-center gap-3">
    {tile("top", "white")}
    {tile("bottom", "navy")}
    {tile("shoes", "white")}
  </div>,
  <div key="tags" className="flex items-center gap-4">
    {tile("top", "white")}
    <div className="flex max-w-[190px] flex-wrap gap-2">
      {["white", "regular", "casual", "weekend"].map((t) => (
        <span key={t} data-pop className="rounded-full bg-white px-3.5 py-1.5 text-[13px] leading-none font-medium text-black sm:text-[15px]">
          {t}
        </span>
      ))}
    </div>
  </div>,
  <div key="buy" className="flex items-center gap-4">
    {tile("shoes", "brown")}
    <p data-pop className="text-[clamp(34px,11vw,64px)] leading-none font-extrabold tracking-tight">
      <span className="text-brand-gradient inline-block">
        +<span data-count>12</span>
      </span>
      <span className="mt-1 block text-[0.3em] tracking-normal text-muted-foreground">new outfits</span>
    </p>
  </div>,
]

// Phones and tablets: one card that plays the three steps like stories. It advances by itself, you can tap a segment to jump,
// and it only runs while on screen.
function HowStory() {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const bars = useRef<(HTMLSpanElement | null)[]>([])
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // The scene springs in, and the active segment fills over the step's time, then hands over to the next one.
  useEffect(() => {
    const sc = scene.current
    if (!sc) return
    const ctx = gsap.context(() => {
      bars.current.forEach((b, i) => b && gsap.set(b, { scaleX: i < active ? 1 : 0, transformOrigin: "0 50%" }))
      if (reduced) return
      gsap.from("[data-pop]", { scale: 0.5, y: 24, opacity: 0, duration: 0.55, ease: "back.out(1.8)", stagger: 0.09, clearProps: "transform,opacity" })
      if (active === 2) {
        const n = { v: 0 }
        const num = sc.querySelector("[data-count]")
        gsap.to(n, { v: 12, duration: 1, delay: 0.3, ease: "power2.out", snap: { v: 1 }, onUpdate: () => void (num && (num.textContent = String(n.v))) })
      }
      if (visible) {
        gsap.to(bars.current[active], { scaleX: 1, duration: STEP_SECONDS, ease: "none", onComplete: () => setActive((a) => (a + 1) % STEPS.length) })
      }
    }, root)
    return () => ctx.revert()
  }, [active, visible, reduced])

  return (
    <div ref={root} className="overflow-hidden rounded-3xl bg-panel lg:hidden">
      <div role="tablist" aria-label="How it works" className="flex gap-1.5 p-3 pb-0">
        {STEPS.map((s, i) => (
          <button key={s.title} role="tab" aria-selected={active === i} aria-label={s.title} onClick={() => setActive(i)} className="group h-8 flex-1 cursor-pointer">
            <span className="block h-1 overflow-hidden rounded-full bg-white/15">
              <span ref={(n) => void (bars.current[i] = n)} className="block h-full w-full origin-left rounded-full bg-[linear-gradient(100deg,#d4472f,var(--brand-deep))]" />
            </span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="px-5 pb-6 sm:px-8 sm:pb-8">
        <div ref={scene} key={active} className="grid min-h-[clamp(150px,44vw,210px)] place-items-center">
          {SCENES[active]}
        </div>
        <h3 className="text-[24px] leading-[1.05] tracking-tight uppercase sm:text-[32px]">{STEPS[active].title}</h3>
        <p className="mt-2 min-h-[63px] max-w-[52ch] text-[14px] leading-snug text-muted-foreground sm:min-h-[48px] sm:text-[16px]">{STEPS[active].body}</p>
      </div>
    </div>
  )
}

export function HowItWorks() {
  return (
    <section className="space-y-6 lg:space-y-8">
      <SectionLabel>How it works</SectionLabel>
      <HowStory />
      <ol className="hidden gap-6 lg:grid lg:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="rounded-[28px] bg-panel p-8">
            <p className="mono text-muted-foreground">Step {i + 1}</p>
            <h3 className="mt-3 text-[40px] leading-[1.05] tracking-tight uppercase">{s.title}</h3>
            <p className="mono mt-4 text-ink">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
