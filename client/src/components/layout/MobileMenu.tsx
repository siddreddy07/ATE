import gsap from "gsap"
import { ArrowUpRight } from "lucide-react"
import { useEffect, useLayoutEffect, useRef } from "react"
import { NavLink } from "react-router"

import { Button } from "@/components/ui/button"

type NavEntry = { to: string; label: string }

// Full-screen menu for phones and tablets. It opens as a circle growing out of the menu button, the links rise out of masks one after
// another, and closing plays the same thing backwards. Reduced motion gets a plain fade.
export function MobileMenu({ open, onClose, nav, onAdd }: { open: boolean; onClose: () => void; nav: NavEntry[]; onAdd: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const ctx = gsap.context(() => {
      const t = gsap.timeline({
        paused: true,
        onStart: () => void (el.style.visibility = "visible"),
        onReverseComplete: () => void (el.style.visibility = "hidden"),
      })
      tl.current = t
      if (reduced) {
        t.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2 })
      } else {
        // The circle is centred on the menu button (top left of the header).
        t.fromTo(el, { clipPath: "circle(0px at 28px 32px)" }, { clipPath: "circle(150vmax at 28px 32px)", duration: 0.85, ease: "power3.inOut" }, 0)
          .fromTo("[data-link]", { yPercent: 115, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 0.75, ease: "power4.out", stagger: 0.08 }, 0.3)
          .fromTo("[data-rule]", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.out", stagger: 0.08, transformOrigin: "0 50%" }, 0.3)
          .fromTo("[data-foot]", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.75)
      }
    }, el)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const t = tl.current
    if (!t) return
    if (open) {
      t.timeScale(1).play()
    } else {
      t.timeScale(1.5).reverse()
    }
    document.documentElement.style.overflow = open ? "hidden" : ""
    return () => void (document.documentElement.style.overflow = "")
  }, [open])

  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    const wide = window.matchMedia("(min-width: 1024px)")
    const grow = () => wide.matches && onClose()
    window.addEventListener("keydown", key)
    wide.addEventListener("change", grow)
    return () => {
      window.removeEventListener("keydown", key)
      wide.removeEventListener("change", grow)
    }
  }, [open, onClose])

  return (
    <div
      ref={root}
      id="mobile-menu"
      aria-hidden={!open}
      inert={!open}
      style={{ visibility: "hidden" }}
      className="fixed inset-0 z-20 flex flex-col bg-background pt-16 lg:hidden"
    >
      <div aria-hidden className="pointer-events-none absolute -right-[30%] -bottom-[20%] size-[90vmax] bg-[radial-gradient(closest-side,rgba(192,57,43,0.22),transparent_70%)]" />
      <nav aria-label="Main" className="relative flex-1 overflow-y-auto px-5 pt-4 sm:px-8 sm:pt-8">
        <ul>
          {nav.map((n) => (
            <li key={n.to} className="group/item relative">
              <NavLink
                to={n.to}
                end
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center justify-between overflow-hidden py-[clamp(10px,2.4vh,22px)] text-[clamp(40px,12vw,88px)] leading-[0.95] tracking-tight uppercase transition-colors duration-300 hover:text-brand focus-visible:text-brand focus-visible:outline-none active:text-brand ${isActive ? "text-brand" : "text-foreground"}`
                }
              >
                <span data-link className="inline-block origin-left transition-[translate] duration-300 ease-out group-hover:translate-x-3 group-focus-visible:translate-x-3 group-active:translate-x-3">
                  {n.label}
                </span>
                <ArrowUpRight aria-hidden className="size-[0.45em] shrink-0 -translate-x-3 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 group-active:translate-x-0 group-active:opacity-100 group-[.active]:translate-x-0 group-[.active]:opacity-100" strokeWidth={1.5} />
              </NavLink>
              <span data-rule aria-hidden className="block h-px w-full bg-white/20 transition-colors duration-300 group-hover/item:bg-brand group-focus-within/item:bg-brand" />
            </li>
          ))}
        </ul>
      </nav>
      <div data-foot className="relative px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8">
        <Button
          variant="brand"
          size="lg"
          className="w-full"
          onClick={() => {
            onClose()
            onAdd()
          }}
        >
          Add clothing items
        </Button>
      </div>
    </div>
  )
}
