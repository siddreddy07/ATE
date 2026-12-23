import { useRef, useState, type CSSProperties, type ReactNode } from "react"

import { cn } from "@/lib/utils"

// A sticker you can push around with the mouse. Touch is left alone so the page still scrolls under a finger.
export function Drag({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const [at, setAt] = useState({ x: 0, y: 0 })
  const from = useRef<{ x: number; y: number } | null>(null)
  const stop = () => (from.current = null)
  return (
    <div
      className={cn("cursor-grab active:z-20 active:cursor-grabbing", className)}
      style={{ ...style, translate: `${at.x}px ${at.y}px` }}
      onPointerDown={(e) => {
        if (e.pointerType === "touch") return
        from.current = { x: e.clientX - at.x, y: e.clientY - at.y }
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => from.current && setAt({ x: e.clientX - from.current.x, y: e.clientY - from.current.y })}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      {children}
    </div>
  )
}
