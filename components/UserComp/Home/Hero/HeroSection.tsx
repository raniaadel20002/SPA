'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import apiClient from '@/clientApi/apiConfig'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { useHeroImages } from '@/features/hero-images'

interface HeroSectionProps {
  local?: string
}

const DEFAULT_HERO_IMAGE = '/home/hero/default.png'
const DEFAULT_HEADING_PRIMARY = 'Your Wellness'
const DEFAULT_HEADING_ACCENT = 'Our Priority'
const DEFAULT_DESCRIPTION =
  'Experience the perfect blend of relaxation and rejuvenation at Lotus Spa Hurghada.'

const FEATURE_HIGHLIGHTS = [
  {
    icon: '/home/hero/Lotus icon (1).svg',
    lineOne: 'Premium Spa',
    lineTwo: 'Experience',
  },
  {
    icon: '/home/hero/Leaf.svg',
    lineOne: 'Natural & Organic',
    lineTwo: 'Products',
  },
  {
    icon: '/home/hero/Therapist in lotus pose.svg',
    lineOne: 'Professional',
    lineTwo: 'Therapists',
  },
] as const

function resolveHeroImageUrl(rawUrl?: string | null): string | null {
  const trimmed = rawUrl?.trim()
  if (!trimmed) return null
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed
  }
  const baseUrl = apiClient.defaults.baseURL
  if (!baseUrl) {
    return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
  }
  try {
    return new URL(trimmed, baseUrl).toString()
  } catch {
    return trimmed
  }
}

function splitHeading(rawTitle?: string | null): {
  primary: string
  accent: string
} {
  const trimmed = rawTitle?.trim()
  if (!trimmed) {
    return {
      primary: DEFAULT_HEADING_PRIMARY,
      accent: DEFAULT_HEADING_ACCENT,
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

export function HeroSection({ local = 'en' }: HeroSectionProps) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null)
  const { data } = useHeroImages({ acceptLanguage: local })

  const activeHero = useMemo(() => {
    const items = data?.data
    if (!Array.isArray(items) || items.length === 0) return null
    const sorted = [...items].sort((a, b) => a.displayOrder - b.displayOrder)
    return sorted[0] ?? null
  }, [data])

  const backendImageUrl = useMemo(
    () => resolveHeroImageUrl(activeHero?.imageUrl),
    [activeHero]
  )

  const heroImageSrc =
    backendImageUrl && failedImageUrl !== backendImageUrl
      ? backendImageUrl
      : DEFAULT_HERO_IMAGE

  const isRemoteImage = /^https?:\/\//i.test(heroImageSrc)
  const heading = splitHeading(activeHero?.title)
  const description = activeHero?.description?.trim() || DEFAULT_DESCRIPTION
  const imageAlt =
    activeHero?.title?.trim() || 'Lotus Spa Hurghada luxury wellness treatment'

  const handleImageError = () => {
    if (backendImageUrl && heroImageSrc === backendImageUrl) {
      setFailedImageUrl(backendImageUrl)
    }
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#F8F8EF] pb-8 sm:pb-10 lg:min-h-[765px] lg:pb-8">
      <Image
        src="/home/hero/091b0f93-13d0-405e-a96b-a8863b42b247 1.svg"
        alt=""
        width={122}
        height={578}
        aria-hidden="true"
        className="pointer-events-none absolute top-[96px] left-0 z-10 hidden w-[74px] select-none sm:block lg:top-[116px] lg:w-[112px] xl:w-[122px]"
      />

      <div className="pointer-events-none absolute top-[140px] right-0 z-0 hidden h-[493px] w-[59%] overflow-hidden lg:block xl:w-[57%]">
        <Image
          src={heroImageSrc}
          alt={imageAlt}
          fill
          preload
          unoptimized={isRemoteImage}
          sizes="59vw"
          onError={handleImageError}
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,#F8F8EF_0%,rgba(248,248,239,0.85)_14%,transparent_40%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,#F8F8EF_0%,transparent_12%,transparent_88%,#F8F8EF_100%)]"
        />
      </div>

      <Navbar local={local} />

      <div className="relative z-20 mx-auto max-w-[1640px] px-5 pt-6 sm:px-8 sm:pt-10 lg:px-16 lg:pt-[68px] xl:px-[104px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mx-auto flex max-w-[540px] flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E5F2C5] px-4 py-1.5 text-[12.5px] font-semibold text-[#1A3419] sm:text-[13px]">
            <Image
              src="/home/hero/Lotus icon.svg"
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0"
            />
            <span>Relax · Rejuvenate · Rebalance</span>
          </div>

          <h1 className="mt-6 font-serif text-[46px] leading-[1.03] font-bold tracking-[-0.01em] text-[#1A3419] sm:text-[64px] lg:text-[98px]">
            {heading.primary}
            {heading.accent && (
              <span className="block font-bold text-[#267D32] italic">
                {heading.accent}
              </span>
            )}
          </h1>

          <p className="mt-6 max-w-[430px] text-[15.5px] leading-[1.65] text-[#1A3419] sm:text-[20px]">
            {description}
          </p>

          <Link
            href={`/${local}/programs`}
            className="mt-7 inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-[#267D32] px-7 text-[15px] font-bold text-white transition-colors hover:bg-[#1A3419]"
          >
            <span>Explore Our Programs</span>
            <FiArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="relative mx-auto mt-8 aspect-[16/10] w-full max-w-[600px] overflow-hidden rounded-3xl shadow-sm lg:hidden">
          <Image
            src={heroImageSrc}
            alt={imageAlt}
            fill
            preload
            unoptimized={isRemoteImage}
            sizes="(max-width: 1024px) 100vw, 600px"
            onError={handleImageError}
            className="object-cover object-center"
          />
        </div>

        <div className="relative z-20 mx-auto mt-8 grid max-w-[711px] grid-cols-1 divide-y divide-[#1A3419] rounded-[70px] bg-[#FDFDFB] px-5 py-3 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 sm:py-4 lg:mt-[58px]">
          {FEATURE_HIGHLIGHTS.map((item) => (
            <div
              key={item.lineOne}
              className="flex items-center justify-center gap-3 py-2.5 sm:px-4 sm:py-0"
            >
              <Image
                src={item.icon}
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
      </div>
    </section>
  )
}
