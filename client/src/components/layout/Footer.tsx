import { Link } from "react-router"

import { Zipper } from "@/components/layout/Zipper"

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/result", label: "Result" },
  { to: "/staples", label: "All staples" },
  { to: "/assistants", label: "Assistants" },
  { to: "/credits", label: "Image credits" },
]

export function Footer() {
  return (
    <footer className="mt-auto overflow-x-clip pt-8 pb-24 lg:pt-20 lg:pb-6">
      <Zipper />
      <div className="mx-auto mt-4 flex max-w-6xl flex-col items-center px-4 text-center lg:mt-8">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-4">
            {LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-flex min-h-9 items-center text-[13px] text-muted-foreground transition-colors duration-150 hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-[12px] text-muted-foreground">Built by N Siddharth Reddy</p>
      </div>
    </footer>
  )
}
