import { Plus } from "lucide-react"
import type { ReactNode } from "react"
import { Link, NavLink } from "react-router"

import { Wordmark } from "@/components/layout/Wordmark"
import { UserAvatar } from "@/components/UserAvatar"
import { currentUser } from "@/data/user"
import { useWardrobe } from "@/store/useWardrobe"
import { cn } from "@/lib/utils"

const NAV = [
  { to: "/result", label: "Result", tilt: "-rotate-3" },
  { to: "/staples", label: "Staples", tilt: "rotate-2" },
  { to: "/assistants", label: "Crew", tilt: "-rotate-1" },
]

// A price tag on a hook. It hangs from the rail and swings when you touch it or land on its page.
function Tag({ children, on, red, tilt }: { children: ReactNode; on?: boolean; red?: boolean; tilt?: string }) {
  return (
    <span key={String(on)} className={cn("flex origin-top flex-col items-center group-hover:animate-swing group-focus-visible:animate-swing", on && "animate-swing", tilt)}>
      <svg aria-hidden viewBox="0 0 14 16" className="h-4 w-3.5 fill-none stroke-ink/80" strokeWidth="2" strokeLinecap="round">
        <path d="M2 9C2 4 4 2 7 2s5 2 4 5c-1 2-4 3-4 5v4" />
      </svg>
      <span aria-hidden className={cn("w-px bg-ink/50 transition-[height] duration-300", on ? "h-4" : "h-1.5")} />
      <span
        className={cn(
          "relative flex h-11 items-center gap-1 px-3 pt-2.5 text-[14px] font-bold whitespace-nowrap uppercase [clip-path:polygon(50%_0,100%_26%,100%_100%,0_100%,0_26%)] sm:px-4 sm:text-[15px]",
          on || red ? "bg-brand text-white" : "bg-white text-black"
        )}
      >
        <span aria-hidden className="absolute top-1.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-background" />
        {children}
      </span>
    </span>
  )
}

// The navbar is a clothing rail: the pages hang from it as tags.
export function SiteHeader() {
  const { items, setAddOpen } = useWardrobe()
  const count = items.length

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-b from-background from-75% to-background/0 pb-2">
      <div className="flex h-12 items-center justify-between px-4 lg:absolute lg:inset-x-0 lg:top-5 lg:z-10 lg:h-16 lg:pointer-events-none lg:px-8">
        <span className="pointer-events-auto">
          <Wordmark />
        </span>
        <Link to="/assistants" className="pointer-events-auto flex items-center gap-2.5">
          <span className="text-[15px] leading-none font-bold">{currentUser.name}</span>
          <UserAvatar size={40} />
        </Link>
      </div>

      <div className="relative h-[74px] lg:h-24">
        {/* The rail. */}
        <span aria-hidden className="absolute inset-x-0 top-[5px] h-1 bg-gradient-to-b from-white via-neutral-400 to-neutral-700" />
        <nav aria-label="Main" className="relative flex items-start justify-center gap-2.5 sm:gap-6">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className="group flex min-h-11 items-start">
              {({ isActive }) => (
                <Tag on={isActive} tilt={n.tilt}>
                  {n.label}
                </Tag>
              )}
            </NavLink>
          ))}
          <button type="button" onClick={() => setAddOpen(true)} aria-label={count ? `My clothes, ${count} added` : "Add clothes"} className="group flex items-start">
            <Tag red tilt="rotate-3">
              {count ? (
                <>
                  Mine <span className="tabular-nums">{count}</span>
                </>
              ) : (
                <>
                  <Plus className="size-4" strokeWidth={3} aria-hidden /> Add
                </>
              )}
            </Tag>
          </button>
        </nav>
      </div>
    </header>
  )
}
