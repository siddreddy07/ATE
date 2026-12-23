import { Link } from "react-router"

import { SectionLabel } from "@/components/SectionLabel"
import { assistants } from "@/data/assistants"

// A quick hello from the helpers; the whole row opens their page.
export function CrewStrip() {
  return (
    <section className="space-y-8">
      <SectionLabel>Your style crew</SectionLabel>
      <Link to="/assistants" className="group flex flex-wrap justify-center gap-6 lg:gap-16">
        {assistants.map((a) => (
          <span key={a.name} className="flex w-32 flex-col items-center gap-2 text-center lg:w-44">
            <a.Face name={a.name} avatar={a.face} size={96} shape="auto" motion="auto" aria-hidden className="transition-transform duration-200 ease-out group-hover:-rotate-6" />
            <span className="text-[20px] font-bold">{a.name}</span>
            <span className="text-[14px] text-muted-foreground">{a.role}</span>
          </span>
        ))}
      </Link>
    </section>
  )
}
