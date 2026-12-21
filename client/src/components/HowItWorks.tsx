import { SectionLabel } from "@/components/SectionLabel"

const STEPS = [
  { title: "Add what you own", body: "Photograph up to 8 pieces: tops, bottoms, shoes and layers. Photos are deleted after 24 hours." },
  { title: "Check the tags", body: "Set colour, fit, formality and occasions for each piece. You can change any tag any time." },
  { title: "Buy one piece", body: "We count every outfit a new piece makes possible, then show the one that adds the most." },
]

export function HowItWorks() {
  return (
    <section className="space-y-8">
      <SectionLabel>How it works</SectionLabel>
      <ol className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        {STEPS.map((s, i) => (
          <li key={s.title} className="rounded-[28px] bg-panel p-6 lg:p-8">
            <p className="mono text-muted-foreground">Step {i + 1}</p>
            <h3 className="mt-3 text-[32px] leading-[1.05] tracking-tight uppercase lg:text-[40px]">{s.title}</h3>
            <p className="mono mt-4 text-ink">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
