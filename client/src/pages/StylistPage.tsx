import { Container } from "@/components/layout/Container"

export default function StylistPage() {
  return (
    <Container className="py-10 lg:py-16">
      <h1 className="text-[40px] leading-[0.98] tracking-tight uppercase lg:text-[72px]">Stylist</h1>
      <p className="mono mt-4 max-w-md text-muted-foreground">Approve or reject outfit combinations. Coming in a later phase.</p>
    </Container>
  )
}
