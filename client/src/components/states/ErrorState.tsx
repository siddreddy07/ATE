import { Button } from "@/components/ui/button"

interface Props {
  message: string // say what failed
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: Props) {
  return (
    <div role="alert" className="my-12 border-l-4 border-brand py-2 pl-5">
      <p className="display max-w-[18ch] text-[40px] lg:text-[64px]">{message}</p>
      <Button variant="outline" size="lg" className="mt-6" onClick={onRetry}>
        Try again
      </Button>
    </div>
  )
}
