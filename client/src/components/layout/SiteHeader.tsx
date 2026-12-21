import { Menu, Shirt, X } from "lucide-react"
import { useState } from "react"
import { NavLink } from "react-router"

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

  return (
    <header className="sticky top-0 z-30 border-b bg-background">
      <div className="mx-auto grid h-16 w-full max-w-[1600px] grid-cols-3 items-center px-4 lg:h-[72px] lg:px-8">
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
            aria-label={open ? "Close menu" : "Open menu"}
            className="-ml-2 grid size-11 place-items-center lg:hidden"
          >
            {open ? <X className="size-6" strokeWidth={1.5} aria-hidden /> : <Menu className="size-6" strokeWidth={1.5} aria-hidden />}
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

      {open && (
        <nav aria-label="Main" className="border-t px-4 pb-6 lg:hidden">
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink
                  to={n.to}
                  end
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `block border-b py-3 text-[40px] leading-none tracking-tight uppercase ${isActive ? "text-ink" : "text-faint"}`}
                >
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
