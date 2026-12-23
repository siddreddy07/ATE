import { StampsAvatar } from "@winkfold/avatars/stamps"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { Link } from "react-router"

import { Reveal } from "@/components/Reveal"
import { Zipper } from "@/components/layout/Zipper"
import { prefersReducedMotion } from "@/lib/motion"
import { photo } from "@/lib/photo"

const sticker = (id: string) => <img src={photo(id)} alt="" loading="lazy" className="size-full object-contain drop-shadow-[0_10px_18px_rgb(0_0_0/0.6)]" />

// Where you can go: the word, what is there, and a sticker that leaps out when you reach for it.
const LINKS = [
  { to: "/", label: "Home", line: "Start with what you own", art: sticker("s1") },
  { to: "/result", label: "Result", line: "Your missing piece", art: sticker("c1") },
  { to: "/staples", label: "All staples", line: "A week of outfits", art: sticker("s3") },
  { to: "/assistants", label: "Assistants", line: "Play with your crew", art: <StampsAvatar name="Match" avatar="stamps/wink" size={120} shape="auto" motion="hover" aria-hidden className="size-full" /> },
]

const TAGLINE = "Find the one new piece that unlocks the most outfits."

export function Footer() {
  return (
    <footer className="mt-auto overflow-x-clip pt-14 pb-24 lg:pt-28 lg:pb-10">
      <Zipper />

      <Reveal>
      <nav aria-label="Footer" className="mx-auto mt-10 max-w-6xl px-4 lg:mt-20">
        <ul className="grid gap-y-3 md:grid-cols-2 md:gap-x-16 md:gap-y-14">
          {LINKS.map((l, i) => (
            <li key={l.to}>
              <Link to={l.to} className="group relative flex min-h-24 items-center justify-between gap-3">
                <span className="relative z-10 min-w-0">
                  <span className="display block whitespace-nowrap text-[clamp(40px,12.5vw,64px)] transition-[translate,color] duration-200 ease-out group-hover:translate-x-2 group-hover:text-brand md:text-[clamp(40px,5vw,72px)]">
                    {l.label}
                  </span>
                  <span className="mt-1 flex items-center gap-2 text-[15px] font-semibold text-muted-foreground group-hover:text-ink lg:text-[18px]">
                    {l.line}
                    <ArrowUpRight className="size-5 text-brand transition-transform duration-200 group-hover:rotate-45" strokeWidth={3} aria-hidden />
                  </span>
                </span>
                <span
                  className={`block size-16 shrink-0 transition-[rotate,scale,opacity] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-125 group-focus-visible:scale-125 sm:size-24 md:size-20 lg:size-28 pointer-fine:scale-90 pointer-fine:opacity-60 pointer-fine:group-hover:opacity-100 ${i % 2 ? "rotate-8 group-hover:-rotate-8" : "-rotate-8 group-hover:rotate-8"}`}
                >
                  {l.art}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      </Reveal>

      {/* The tagline runs past as one long outlined line. It is read once by screen readers. */}
      <p className="sr-only">{TAGLINE}</p>
      <div aria-hidden className="mt-14 -rotate-2 overflow-hidden py-3 select-none lg:mt-24">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <p key={copy} className="display flex shrink-0 items-center gap-8 pr-8 text-[clamp(44px,9vw,120px)] whitespace-nowrap">
              <span className="text-transparent [-webkit-text-stroke:1.5px_var(--color-ink)]">{TAGLINE}</span>
              <span className="text-brand">&#10022;</span>
            </p>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-[15px] font-semibold">Built by N Siddharth Reddy</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })}
          className="group order-first grid size-16 place-content-center rounded-full bg-brand text-white transition-transform duration-200 hover:-rotate-12 active:scale-95 sm:order-none"
          aria-label="Back to top"
        >
          <ArrowUp className="size-7 transition-transform duration-200 group-hover:-translate-y-1" strokeWidth={3} aria-hidden />
        </button>
        <Link to="/credits" className="inline-flex min-h-11 items-center text-[15px] font-semibold text-muted-foreground underline underline-offset-4 hover:text-ink">
          Image credits
        </Link>
      </div>
    </footer>
  )
}
