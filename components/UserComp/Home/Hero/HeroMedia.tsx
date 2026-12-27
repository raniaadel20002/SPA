'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import type { HeroImage } from '@/features/hero-images'

export interface HeroSlide extends HeroImage {
  resolvedUrl: string
}

const HERO_HIGHLIGHT_ICONS = [
  '/home/hero/Lotus icon (1).svg',
  '/home/hero/Leaf.svg',
  '/home/hero/Therapist in lotus pose.svg',
] as const

export function splitHeroHeading(
  rawTitle: string | null | undefined,
  defaultPrimary: string,
  defaultAccent: string
): {
  primary: string
  accent: string
} {
  const trimmed = rawTitle?.trim()
  if (!trimmed) {
    return {
      primary: defaultPrimary,
      accent: defaultAccent,
    }
  }

  const lines = trimmed
    .split(/\r?\n/)
    .map((part) => part.trim())
    .filter(Boolean)
  if (lines.length >= 2) {
    return {
      primary: lines[0],
      accent: lines.slice(1).join(' '),
    }
  }

  const words = trimmed.split(/\s+/)
  if (words.length >= 3) {
    const splitIndex = Math.ceil(words.length / 2)
    return {
      primary: words.slice(0, splitIndex).join(' '),
      accent: words.slice(splitIndex).join(' '),
    }
  }

  if (words.length === 2) {
    return { primary: words[0], accent: words[1] }
  }

  return { primary: trimmed, accent: '' }
}

interface HeroMediaFrameProps {
  slideKey: string
  heroImageSrc: string | null
  imageAlt: string
  isRemoteImage: boolean
  isImageReady: boolean
  prefersReducedMotion: boolean | null
  sizes: string
  onLoad: (loadedUrl: string) => void
  onError: (failedUrl: string) => void
  showEdgeGradients?: boolean
}

export function HeroMediaFrame({
  slideKey,
  heroImageSrc,
  imageAlt,
  isRemoteImage,
  isImageReady,
  prefersReducedMotion,
  sizes,
  onLoad,
  onError,
  showEdgeGradients = false,
}: HeroMediaFrameProps) {
  return (
    <>
      {heroImageSrc ? (
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={slideKey}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: isImageReady ? 1 : 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
          >
            <Image
              src={heroImageSrc}
              alt={imageAlt}
              fill
              preload
              unoptimized={isRemoteImage}
              sizes={sizes}
              onLoad={() => onLoad(heroImageSrc)}
              onError={() => onError(heroImageSrc)}
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none h-full w-full animate-pulse bg-[#E5F2C5]/40"
        />
      )}

      {showEdgeGradients && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_right,#F8F8EF_0%,rgba(248,248,239,0.85)_14%,transparent_40%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_bottom,#F8F8EF_0%,transparent_12%,transparent_88%,#F8F8EF_100%)]"
          />
        </>
      )}
    </>
  )
}

interface HeroHighlightsBarProps {
  items: ReadonlyArray<{ lineOne: string; lineTwo: string }>
}

export function HeroHighlightsBar({ items }: HeroHighlightsBarProps) {
  return (
    <div className="relative z-20 mx-auto mt-8 grid max-w-[711px] grid-cols-1 divide-y divide-[#267D32]/32 rounded-[70px] bg-[#FFFFFF]/72 px-5 py-3 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 sm:py-4 lg:mt-[58px]">
      {items.map((item, idx) => (
        <div
          key={item.lineOne}
          className="flex items-center justify-center gap-3 py-2.5 sm:px-4 sm:py-0"
        >
          <Image
            src={HERO_HIGHLIGHT_ICONS[idx] ?? HERO_HIGHLIGHT_ICONS[0]}
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 shrink-0"
          />
          <div className="text-left text-[13.5px] leading-[1.3] font-semibold text-[#1A3419]">
            <span className="block">{item.lineOne}</span>
            <span className="block">{item.lineTwo}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
