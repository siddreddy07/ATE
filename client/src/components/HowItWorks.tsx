import { SectionLabel } from "@/components/SectionLabel"

const STEPS = [
  { title: "Add what you own", body: "Photograph a few pieces you own. A top and a bottom is enough to start. Photos are deleted after 24 hours." },
  { title: "Check the tags", body: "Set colour, fit, formality and occasions for each piece. You can change any tag any time." },
  { title: "Get your top 3", body: "ATE picks the new pieces to buy that work with the most of what you own, and shows your top 3." },
]

export function HowItWorks() {
  return (
    <section className="space-y-6">
      <SectionLabel>How it works</SectionLabel>
      <ol className="grid gap-8 lg:grid-cols-3 lg:gap-12">
        {STEPS.map((s) => (
          <li key={s.title}>
            <h3 className="text-[20px] font-bold">{s.title}</h3>
            <p className="mt-2 max-w-[40ch] text-[16px] leading-snug text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
