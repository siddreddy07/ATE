import { useMemo, type ReactNode } from "react"
import { Link } from "react-router"

import { ClosetRail } from "@/components/ClosetRail"
import { DangerZone } from "@/components/DangerZone"
import { Garment } from "@/components/Garment"
import { MemberTag } from "@/components/MemberTag"
import { Container } from "@/components/layout/Container"
import { Reveal } from "@/components/Reveal"
import { SectionLabel } from "@/components/SectionLabel"
import { Button, buttonVariants } from "@/components/ui/button"
import { allOutfitsFor, recommendFor } from "@/lib/mockEngine"
import { cn } from "@/lib/utils"
import { newOutfits } from "@/lib/words"
import { useUser } from "@/store/useUser"
import { useWardrobe } from "@/store/useWardrobe"
import { OCCASIONS, type Fit } from "@/types"

const FITS: Fit[] = ["slim", "regular", "relaxed", "oversized"]

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={cn("min-h-11 rounded-full px-4 text-[15px] font-bold capitalize transition-colors duration-150", on ? "bg-brand text-white" : "bg-white/10 hover:bg-white/20")}>
      {children}
    </button>
  )
}

export default function ProfilePage() {
  const { user, fit, occasions, logIn, logOut, setFit, toggleOccasion } = useUser()
  const { items, sessionId, setAddOpen } = useWardrobe()
  const { outfits, next } = useMemo(() => ({ outfits: allOutfitsFor(items).length, next: recommendFor(items).picks[0] }), [items])

  if (!user)
    return (
      <Container className="grid min-h-[60svh] place-content-center justify-items-center gap-4 py-12 text-center">
        <h1 className="display text-[40px] lg:text-[64px]">You&rsquo;re logged out.</h1>
        <Button size="lg" variant="brand" className="h-12 px-10" onClick={logIn}>
          Log in
        </Button>
      </Container>
    )

  return (
    <Container className="space-y-12 pt-4 pb-10 lg:space-y-16 lg:pt-8">
      <Reveal>
        <MemberTag
          name={user.name}
          number={sessionId.slice(-4)}
          className="mx-auto w-full max-w-sm"
          stats={[
            [items.length, "pieces"],
            [outfits, "outfits"],
            [next ? `+${next.adds}` : 0, "next buy"],
          ]}
        />
      </Reveal>

      <Reveal>
        <section aria-label="Your wardrobe" className="space-y-5">
          <SectionLabel>Your wardrobe</SectionLabel>
          {items.length > 0 ? (
            <div className="border-t-4 border-neutral-500 pt-4">
              <ClosetRail items={items} />
            </div>
          ) : (
            <p className="text-muted-foreground">Nothing hanging here yet.</p>
          )}
          <Button size="lg" variant="outline" onClick={() => setAddOpen(true)}>
            {items.length ? "Edit my clothes" : "Add clothing items"}
          </Button>
        </section>
      </Reveal>

      {next && (
        <Reveal>
          <section aria-label="Your next buy" className="flex items-center gap-4">
            <span className="block size-28 shrink-0 lg:size-40">
              <Garment src={next.item.image_url} alt={next.item.name} />
            </span>
            <div className="space-y-2">
              <p className="display text-[24px] lg:text-[36px]">Next: {next.item.name}</p>
              <p className="text-[14px] font-semibold text-muted-foreground">
                +{next.adds} {newOutfits(next.adds)}
              </p>
              <Link to="/result" className={buttonVariants({ variant: "brand", size: "lg" })}>
                See why
              </Link>
            </div>
          </section>
        </Reveal>
      )}

      <Reveal>
        <section aria-label="Your style" className="space-y-5">
          <SectionLabel>Your style</SectionLabel>
          <div className="space-y-2">
            <h3 className="text-[15px] font-bold">Fit you like</h3>
            <div className="flex flex-wrap gap-2">
              {FITS.map((f) => (
                <Chip key={f} on={fit === f} onClick={() => setFit(f)}>
                  {f}
                </Chip>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-[15px] font-bold">Where you usually go</h3>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS.map((o) => (
                <Chip key={o} on={occasions.includes(o)} onClick={() => toggleOccasion(o)}>
                  {o}
                </Chip>
              ))}
            </div>
          </div>
          <p className="text-[13px] text-muted-foreground">Kept for this visit. Your picks don&rsquo;t use these yet.</p>
        </section>
      </Reveal>

      <Button variant="ghost" size="lg" className="text-destructive" onClick={logOut}>
        Log out
      </Button>

      <DangerZone />
    </Container>
  )
}
