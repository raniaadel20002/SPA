import type { Variants } from 'framer-motion'

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.12,
} as const

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
}

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
}

export const subtleCardHoverTap = {
  whileHover: { y: -3 },
  whileTap: { scale: 0.99 },
  transition: { duration: 0.2, ease: 'easeOut' as const },
}
