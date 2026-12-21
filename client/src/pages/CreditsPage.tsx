import { Container } from "@/components/layout/Container"

export default function CreditsPage() {
  return (
    <Container className="py-10 lg:py-16">
      <h1 className="text-[40px] leading-[0.98] tracking-tight uppercase lg:text-[72px]">Image credits</h1>
      <p className="mono mt-4 max-w-md text-muted-foreground">Every photo and its licence will be listed here.</p>
    </Container>
  )
}
