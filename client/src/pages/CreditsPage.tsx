import { Container } from "@/components/layout/Container"
import { PageTitle } from "@/components/layout/PageTitle"
import { Reveal } from "@/components/Reveal"
import { credits } from "@/data/credits"
import { photo } from "@/lib/photo"

export default function CreditsPage() {
  return (
    <Container className="pb-24">
      <PageTitle title="Image credits">
        Every garment is cut out from an Unsplash photo, used under the{" "}
        <a href="https://unsplash.com/license" className="text-ink underline underline-offset-4">
          Unsplash License
        </a>
        , and some are recoloured.
      </PageTitle>
      <Reveal delay={0.1}>
      <ul className="grid border-t sm:grid-cols-2 sm:gap-x-8">
        {credits.map((c) => (
          <li key={c.id} className="border-b">
            <a href={c.url} target="_blank" rel="noreferrer" className="flex items-center gap-4 py-3 hover:text-brand">
              <img src={photo(c.id)} alt="" loading="lazy" className="size-16 object-contain" />
              <span className="min-w-0 flex-1 truncate text-[18px] font-semibold">{c.author}</span>
              <span className="mono text-muted-foreground">View photo</span>
            </a>
          </li>
        ))}
      </ul>
      </Reveal>
    </Container>
  )
}
