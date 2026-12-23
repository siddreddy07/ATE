import { motion, useReducedMotion } from "motion/react"
import type { ReactNode } from "react"

// Fades its content up once, the first time it scrolls into view.
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const still = useReducedMotion() // reduced motion keeps the fade and drops the movement
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, transform: still ? "none" : "translateY(16px)" }}
      whileInView={{ opacity: 1, transform: "none" }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.45, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  )
}
