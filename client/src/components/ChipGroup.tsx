import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

interface Props<T extends string | number> {
  label: string
  hint?: string
  options: readonly T[]
  value: T[] // one entry for single-select
  onChange: (next: T[]) => void
  multiple?: boolean
}

// One settings row: the label (and a short hint) on the left, the chips on the right.
// On phones the label sits above the chips. Chips are shadcn ToggleGroup items; selected = light fill.
export function ChipGroup<T extends string | number>({ label, hint, options, value, onChange, multiple }: Props<T>) {
  const byString = new Map(options.map((o) => [String(o), o]))
  return (
    <div role="group" aria-label={label} className="grid gap-1.5 border-b py-2.5 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[8rem_1fr] sm:gap-3">
      <div aria-hidden className="sm:pt-1.5">
        <p className="mono text-foreground">{label}</p>
        {hint && <p className="mono text-[11px] leading-tight text-muted-foreground">{hint}</p>}
      </div>
      <ToggleGroup
        multiple={multiple}
        variant="outline"
        spacing={1}
        className="w-full flex-wrap justify-start"
        value={value.map(String)}
        onValueChange={(next: string[]) => {
          if (next.length === 0 && !multiple) return // single-select can't be cleared
          onChange(next.map((v) => byString.get(v) as T))
        }}
      >
        {options.map((opt) => (
          <ToggleGroupItem
            key={opt}
            value={String(opt)}
            className="h-8 rounded-full px-2.5 text-xs font-medium sm:px-3 sm:text-[13px] capitalize transition-transform active:scale-95 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary"
          >
            {opt}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
