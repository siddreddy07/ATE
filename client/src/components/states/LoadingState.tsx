import { Skeleton } from "@/components/ui/skeleton"

export function LoadingState({ label = "Reading your clothes..." }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="py-10">
      <p className="display text-[40px] lg:text-[64px]">{label}</p>
      <div className="mt-8 grid grid-cols-3 gap-3 lg:gap-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="aspect-[4/5] rounded-md" />
        ))}
      </div>
    </div>
  )
}
