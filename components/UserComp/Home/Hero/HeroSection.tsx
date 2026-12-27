'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { useHeroImages } from '@/features/hero-images'
import { getTranslations, normalizeLocale } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import {
  HeroHighlightsBar,
  HeroMediaFrame,
  splitHeroHeading,
  type HeroSlide,
} from './HeroMedia'
import { HeroSliderControls } from './HeroSliderControls'

interface HeroSectionProps {
  local?: string
}

const DEFAULT_HERO_IMAGE = '/home/hero/default.png'
const SLIDE_INTERVAL_MS = 3000

export function HeroSection({ local = 'en' }: HeroSectionProps) {
  const locale = normalizeLocale(local)
  const t = getTranslations(locale)
  const prefersReducedMotion = useReducedMotion()

  const [activeIndex, setActiveIndex] = useState(0)
  const [failedUrls, setFailedUrls] = useState<Record<string, true>>({})
  const [loadedUrls, setLoadedUrls] = useState<Record<string, true>>({})

  const { data, isPending } = useHeroImages({
    PageNumber: 1,
    PageSize: 50,
    acceptLanguage: locale,
  })

  const heroSlides = useMemo<HeroSlide[]>(() => {
    const items = data?.data
    if (!Array.isArray(items) || items.length === 0) return []

    return [...items]
      .sort(
        (a, b) =>
          a.displayOrder - b.displayOrder ||
          a.createdAt.localeCompare(b.createdAt)
      )
      .map((item) => {
        const resolvedUrl = resolveMediaUrl(item.imageUrl)
        if (!resolvedUrl) return null
        return { ...item, resolvedUrl }
      })
      .filter((item): item is HeroSlide => item !== null)
  }, [data])

  const slideCount = heroSlides.length
  const safeIndex = slideCount > 0 ? activeIndex % slideCount : 0
  const activeSlide = heroSlides[safeIndex] ?? null

  useEffect(() => {
    if (heroSlides.length === 0) return

    let active = true
    const preloaded: HTMLImageElement[] = []

    for (const slide of heroSlides) {
      const url = slide.resolvedUrl
      if (!/^https?:\/\//i.test(url)) continue

      const img = new window.Image()
      const markLoaded = () => {
        if (!active) return
        setLoadedUrls((prev) => (prev[url] ? prev : { ...prev, [url]: true }))
      }
      img.onload = markLoaded
      img.src = url
      if (img.complete && img.naturalWidth > 0) {
        queueMicrotask(markLoaded)
      }
      preloaded.push(img)
    }

    return () => {
      active = false
      for (const img of preloaded) {
        img.onload = null
      }
    }
  }, [heroSlides])

  const handlePrev = () => {
    if (slideCount <= 1) return
    setActiveIndex((prev) => {
      const current = ((prev % slideCount) + slideCount) % slideCount
      return (current - 1 + slideCount) % slideCount
    })
  }

  const handleNext = () => {
    if (slideCount <= 1) return
    setActiveIndex((prev) => {
      const current = ((prev % slideCount) + slideCount) % slideCount
      return (current + 1) % slideCount
    })
  }

  const handleSelect = (index: number) => {
    if (slideCount <= 1) return
    setActiveIndex(Math.max(0, Math.min(index, slideCount - 1)))
  }

  useEffect(() => {
    if (slideCount <= 1) {
      return
    }
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearTimeout(timer)
  }, [slideCount, safeIndex])

  const showFallbackDefault = !isPending && slideCount === 0
  const slideUrl = activeSlide?.resolvedUrl ?? null
  const isSlideBroken = slideUrl ? Boolean(failedUrls[slideUrl]) : false

  const heroImageSrc = isPending
    ? null
    : slideUrl && !isSlideBroken
      ? slideUrl
      : showFallbackDefault || isSlideBroken
        ? DEFAULT_HERO_IMAGE
        : null

  const isRemoteImage = heroImageSrc
    ? /^https?:\/\//i.test(heroImageSrc)
    : false
  const isImageReady = heroImageSrc
    ? !isRemoteImage || Boolean(loadedUrls[heroImageSrc])
    : false

  const heading = splitHeroHeading(
    activeSlide?.title,
    t.hero.defaultPrimary,
    t.hero.defaultAccent
  )
  const description =
    activeSlide?.description?.trim() || t.hero.defaultDescription
  const imageAlt =
    activeSlide?.title?.trim() || 'Lotus Spa Hurghada luxury wellness treatment'

  const handleImageLoad = (loadedUrl: string) => {
    if (/^https?:\/\//i.test(loadedUrl)) {
      setLoadedUrls((prev) =>
        prev[loadedUrl] ? prev : { ...prev, [loadedUrl]: true }
      )
    }
  }

  const handleImageError = (failedUrl: string) => {
    if (/^https?:\/\//i.test(failedUrl)) {
      setFailedUrls((prev) =>
        prev[failedUrl] ? prev : { ...prev, [failedUrl]: true }
      )
    }
  }

  const sharedMediaProps = {
    slideKey: activeSlide?.id ?? heroImageSrc ?? 'hero-empty',
    heroImageSrc,
    imageAlt,
    isRemoteImage,
    isImageReady,
    prefersReducedMotion,
    onLoad: handleImageLoad,
    onError: handleImageError,
  }

  const controlsProps = {
    total: slideCount,
    activeIndex: safeIndex,
    onPrev: handlePrev,
    onNext: handleNext,
    onSelect: handleSelect,
    previousLabel: t.hero.previousSlide,
    nextLabel: t.hero.nextSlide,
    slidePrefix: t.hero.slidePrefix,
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

      <div className="pointer-events-none absolute top-[140px] right-0 z-0 hidden h-[493px] w-[59%] overflow-hidden bg-[#E5F2C5]/25 lg:block xl:w-[57%]">
        <HeroMediaFrame {...sharedMediaProps} sizes="59vw" showEdgeGradients />
      </div>

      <div className="pointer-events-none absolute top-[140px] right-0 z-30 hidden h-[493px] w-[59%] lg:block xl:w-[57%]">
        <HeroSliderControls
          {...controlsProps}
          className="absolute right-8 bottom-7 xl:right-[104px]"
        />
      </div>

      <Navbar local={locale} />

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
            <span>{t.hero.badge}</span>
          </div>

          {isPending ? (
            <div
              aria-hidden="true"
              className="mt-6 w-full max-w-[480px] space-y-4"
            >
              <div className="mx-auto h-12 w-4/5 animate-pulse rounded-2xl bg-[#E5F2C5]/55 sm:h-16 lg:mx-0" />
              <div className="mx-auto h-12 w-3/5 animate-pulse rounded-2xl bg-[#E5F2C5]/45 sm:h-16 lg:mx-0" />
              <div className="mx-auto mt-6 h-5 w-full animate-pulse rounded-full bg-[#E5F2C5]/40 lg:mx-0" />
              <div className="mx-auto h-5 w-3/4 animate-pulse rounded-full bg-[#E5F2C5]/35 lg:mx-0" />
            </div>
          ) : (
            <motion.div
              key={activeSlide?.id ?? `default-${locale}`}
              initial={prefersReducedMotion ? false : { opacity: 0.4, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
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
            </motion.div>
          )}

          <Link
            href={`/${locale}/programs`}
            className="mt-7 inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-[#267D32] px-7 text-[15px] font-bold text-white transition-colors hover:bg-[#1A3419]"
          >
            <span>{t.hero.exploreButton}</span>
            <FiArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="relative mx-auto mt-8 aspect-[16/10] w-full max-w-[600px] overflow-hidden rounded-3xl bg-[#E5F2C5]/25 shadow-sm lg:hidden">
          <HeroMediaFrame
            {...sharedMediaProps}
            sizes="(max-width: 1024px) 100vw, 600px"
          />
          <HeroSliderControls
            {...controlsProps}
            className="absolute bottom-3 left-1/2 z-30 -translate-x-1/2"
          />
        </div>

        <HeroHighlightsBar items={t.hero.highlights} />
      </div>
    </section>
  )
}
