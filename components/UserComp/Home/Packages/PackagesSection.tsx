'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { enrichPackagePrograms, usePackages } from '@/features/packages'
import { usePrograms } from '@/features/programs'
import { getTranslations } from '@/shared/i18n'
import { sortByDisplayOrder } from '@/shared/utils/displayOrder'
import { PackageCard } from './PackageCard'

interface PackagesSectionProps {
  local?: string
}

export function PackagesSection({ local = 'en' }: PackagesSectionProps) {
  const t = getTranslations(local)
  const { data, isLoading } = usePackages({
    PageNumber: 1,
    PageSize: 50,
    includeInactive: false,
    acceptLanguage: local,
  })
  const { data: programsData } = usePrograms({
    PageNumber: 1,
    PageSize: 100,
    includeInactive: false,
    acceptLanguage: local,
  })
  const packages = useMemo(() => {
    const rawPackages = sortByDisplayOrder(data?.data ?? [])
    const allPrograms = sortByDisplayOrder(programsData?.data ?? [])
    return rawPackages.map((pkg) => ({
      ...pkg,
      programs: enrichPackagePrograms(pkg.programs, allPrograms),
    }))
  }, [data?.data, programsData?.data])

  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const isDraggingRef = useRef(false)
  const cleanupDragRef = useRef<(() => void) | null>(null)
  const [canScroll, setCanScroll] = useState(false)

  const measureOverflow = useCallback(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const nextCanScroll = viewport.scrollWidth - viewport.clientWidth > 1
    setCanScroll((prev) => (prev === nextCanScroll ? prev : nextCanScroll))
  }, [])

  useEffect(() => {
    measureOverflow()
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track || typeof ResizeObserver === 'undefined') return

    const observer = new ResizeObserver(measureOverflow)
    observer.observe(viewport)
    observer.observe(track)
    return () => observer.disconnect()
  }, [measureOverflow, packages.length])

  useEffect(() => {
    return () => {
      cleanupDragRef.current?.()
    }
  }, [])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !canScroll) {
      return
    }
    const viewport = viewportRef.current
    if (!viewport) return

    cleanupDragRef.current?.()

    const startX = event.clientX
    const startScrollLeft = viewport.scrollLeft
    let hasMoved = false
    let rafId = 0
    let latestClientX = startX

    const applyScroll = () => {
      rafId = 0
      viewport.scrollLeft = startScrollLeft - (latestClientX - startX)
    }

    const handlePointerMove = (moveEvent: PointerEvent) => {
      latestClientX = moveEvent.clientX
      if (!hasMoved && Math.abs(latestClientX - startX) > 5) {
        hasMoved = true
        isDraggingRef.current = true
      }
      if (hasMoved && !rafId) {
        rafId = window.requestAnimationFrame(applyScroll)
      }
    }

    const handlePointerEnd = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
      if (hasMoved) {
        viewport.scrollLeft = startScrollLeft - (latestClientX - startX)
        window.requestAnimationFrame(() => {
          isDraggingRef.current = false
        })
      } else {
        isDraggingRef.current = false
      }
      cleanup()
    }

    const cleanup = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerEnd)
      window.removeEventListener('pointercancel', handlePointerEnd)
      if (cleanupDragRef.current === cleanup) {
        cleanupDragRef.current = null
      }
    }

    cleanupDragRef.current = cleanup
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerEnd)
    window.addEventListener('pointercancel', handlePointerEnd)
  }

  const handleCardClickCapture = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (isDraggingRef.current) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return (
    <section
      aria-labelledby="packages-heading"
      className="relative w-full overflow-hidden bg-[#F9F9F0] pt-12 pb-14 sm:pt-14 sm:pb-16 lg:pt-[50px] lg:pb-[60px]"
    >
      <Image
        src="/home/Packages/Upper right botanical wash.svg"
        alt=""
        width={365}
        height={264}
        aria-hidden="true"
        className="pointer-events-none absolute lg:top-15 top-20 right-0 z-0 w-[210px] select-none sm:w-[290px] lg:w-[365px]"
      />

      <div className="relative z-10 mx-auto max-w-[1640px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto flex max-w-[760px] flex-col items-center px-5 text-center sm:px-8"
        >
          <div className="flex items-center justify-center gap-5 sm:gap-9">
            <span className="h-px w-12 bg-[#267D32] sm:w-28 lg:w-[180px]" />
            <div className="inline-flex h-[48px] items-center gap-2.5 rounded-full bg-[#E5F2C5] px-7 text-[15px] font-bold text-[#1A3419] sm:h-[51px] sm:text-[16px]">
              <Image
                src="/home/hero/Lotus icon.svg"
                alt=""
                width={22}
                height={22}
                className="h-[22px] w-[22px] shrink-0"
              />
              <span>{t.packagesSection.badge}</span>
            </div>
            <span className="h-px w-12 bg-[#267D32] sm:w-28 lg:w-[180px]" />
          </div>

          <h2
            id="packages-heading"
            className="mt-4 font-serif text-[38px] leading-[1.1] font-bold text-[#1A3419] sm:text-[50px] lg:text-[56px]"
          >
            {t.packagesSection.heading}
          </h2>

          <p className="mt-2.5 max-w-[750px]  text-[15px] leading-[1.55] text-[#1A3419] sm:text-[19px]">
            {t.packagesSection.subtitle}
          </p>
        </motion.div>

        {isLoading ? (
          <div className="mt-10 flex gap-6 overflow-hidden px-5 sm:px-8 lg:px-16 xl:px-[104px]">
            {[0, 1, 2, 3].map((skeleton) => (
              <div
                key={skeleton}
                className="h-[520px] w-[310px] shrink-0 animate-pulse rounded-[20px] bg-[#E5F2C5]/40 sm:w-[350px] lg:h-[546px] lg:w-[382px]"
              />
            ))}
          </div>
        ) : packages.length > 0 ? (
          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            className={`mt-9 overflow-x-auto overscroll-x-contain pt-2 pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:mt-10 ${
              canScroll ? 'cursor-grab select-none active:cursor-grabbing' : ''
            }`}
          >
            <div
              ref={trackRef}
              className="flex w-max gap-6 px-5 sm:px-8 lg:px-16 xl:px-[104px]"
            >
              {packages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  local={local}
                  onClickCapture={handleCardClickCapture}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-5 mt-10 rounded-3xl border border-[#1A3419]/10 bg-[#F6F3EC] px-6 py-12 text-center sm:mx-8 lg:mx-16 xl:mx-[104px]">
            <p className="text-[15px] text-[#1A3419]/75">
              {t.packagesSection.empty}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
