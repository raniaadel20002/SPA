'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { useWebsiteSettings } from '@/features/settings'

function buildWhatsAppHref(rawValue?: string): string | null {
  const trimmed = rawValue?.trim()
  if (!trimmed || trimmed.startsWith('#')) return null

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed
  }

  const digits = trimmed.replace(/\D/g, '')
  if (!digits) return null
  return `https://wa.me/${digits}`
}

export function FloatingWhatsAppButton() {
  const prefersReducedMotion = useReducedMotion()
  const { settingsMap, isLoading } = useWebsiteSettings()

  const configuredValue =
    settingsMap.get('floating_whatsapp')?.trim() ||
    settingsMap.get('whatsapp_number')?.trim()
  const href = buildWhatsAppHref(configuredValue)

  if (isLoading || !href) {
    return null
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`WhatsApp (${configuredValue})`}
      title={configuredValue}
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 10 }}
      animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="fixed right-5 bottom-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#267D32] text-white shadow-[0_12px_28px_rgba(26,52,25,0.28)] ring-2 ring-[#E5F2C5]/85 transition-colors hover:bg-[#1A3419] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#267D32] sm:right-7 sm:bottom-7"
    >
      <FaWhatsapp size={26} aria-hidden="true" />
    </motion.a>
  )
}
