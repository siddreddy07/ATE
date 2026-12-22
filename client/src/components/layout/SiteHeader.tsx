import { Shirt } from "lucide-react"
import { useCallback, useState } from "react"
import { NavLink } from "react-router"

import { MobileMenu } from "@/components/layout/MobileMenu"
import { Wordmark } from "@/components/layout/Wordmark"
import { useWardrobe } from "@/store/useWardrobe"

const NAV = [
  { to: "/", label: "Home" },
  { to: "/result", label: "Result" },
  { to: "/staples", label: "All staples" },
  { to: "/stylist", label: "Stylist" },
]

// A nav link with an underline that draws in on hover and stays under the current page.
function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink to={to} end className="mono group inline-flex h-11 items-center text-[15px] text-ink">
      {({ isActive }) => (
        <span className="relative">
          {label}
          <span
            aria-hidden
            className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-ink transition-transform duration-300 ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
          />
        </span>
      )}
    </NavLink>
  )
}

// Links on the left, wordmark in the middle, the clothes button on the right.
export function SiteHeader() {
  const { items, setAddOpen } = useWardrobe()
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  return (
    <header className="sticky top-0 z-30 border-b bg-background">
      <div className="relative z-30 mx-auto grid h-16 w-full max-w-[1600px] grid-cols-3 items-center px-4 lg:h-[72px] lg:px-8">
        <div className="flex items-center">
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {NAV.map((n) => (
              <NavItem key={n.to} to={n.to} label={n.label} />
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="group relative -ml-2 size-11 lg:hidden"
          >
            {/* Two bars that cross into an X: the top one drops to the middle and turns, the bottom one rises and turns the other way. */}
            <span aria-hidden className={`absolute top-1/2 left-1/2 h-px w-6 -translate-x-1/2 bg-ink transition-all duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${open ? "-translate-y-1/2 rotate-45" : "-translate-y-[5px]"}`} />
            <span aria-hidden className={`absolute top-1/2 left-1/2 h-px bg-ink transition-all duration-500 ease-[cubic-bezier(.7,0,.2,1)] ${open ? "w-6 -translate-x-1/2 -translate-y-1/2 -rotate-45" : "w-4 -translate-x-[12px] translate-y-[4px]"}`} />
          </button>
        </div>

        <div className="justify-self-center">
          <Wordmark />
        </div>

        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => setAddOpen(true)}
            aria-label={`My clothes, ${items.length} added`}
            className="relative -mr-2 grid size-11 place-items-center lg:mr-0"
          >
            <Shirt className="size-6" strokeWidth={1.5} aria-hidden />
            {items.length > 0 && (
              <span className="mono absolute top-1 right-0 grid min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] leading-5 text-background">{items.length}</span>
            )}
          </button>
        </div>
      </div>

      <MobileMenu open={open} onClose={close} nav={NAV} onAdd={() => setAddOpen(true)} />
    </header>
  )
}
