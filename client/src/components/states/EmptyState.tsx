import type { ReactNode } from "react"

export function EmptyState({ message = "Add a few photos to start.", action }: { message?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <p className="text-lead">{message}</p>
      {action}
    </div>
  )
}
