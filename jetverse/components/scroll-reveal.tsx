"use client"

import { ReactNode, useRef } from "react"
import { motion, useInView } from "framer-motion"

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  yOffset?: number
  /** If true, reveal only once; if false, reveal again on scroll-up */
  once?: boolean
}

/**
 * ScrollReveal
 * A lightweight wrapper that fades and slides content in when it enters the viewport
 * and hides it again when it leaves (when once=false).
 */
export function ScrollReveal({ children, delay = 0, yOffset = 24, once = false }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref, { amount: 0.25, margin: "0px 0px -10% 0px", once })

  const variants = {
    hidden: { opacity: 0, y: yOffset, filter: "blur(4px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  )
}
