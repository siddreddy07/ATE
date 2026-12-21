import { Skeleton } from "@/components/ui/skeleton"

export function LoadingState({ label = "Reading your clothes..." }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="space-y-4 pt-4">
      <p className="mono text-muted-foreground">{label}</p>
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="aspect-square rounded-[20px]" />
        ))}
      </div>
    </div>
  )
}
