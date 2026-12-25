'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import {
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiX,
} from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { useGalleryImages, type GalleryImage } from '@/features/gallery'
import { getTranslations } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import {
  MOTION_VIEWPORT,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/shared/utils/motion'

interface GalleryGridProps {
  local?: string
}

function getGridSpanClass(index: number): string {
  const pos = index % 10
  if (pos === 0 || pos === 1 || pos === 8 || pos === 9) {
    return 'lg:col-span-5'
  }
  if (pos === 3 || pos === 6) {
    return 'lg:col-span-4'
  }
  return 'lg:col-span-3'
}

export function GalleryGrid({ local = 'en' }: GalleryGridProps) {
  const t = getTranslations(local)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const { data, isLoading } = useGalleryImages()

  const images = useMemo(() => {
    const items = data?.data ?? []
    return items.filter((item): item is GalleryImage =>
      Boolean(resolveMediaUrl(item.imageUrl))
    )
  }, [data])

  const activeItem =
    selectedIndex !== null ? (images[selectedIndex] ?? null) : null
  const activeUrl = activeItem ? resolveMediaUrl(activeItem.imageUrl) : null

  const handlePrev = () => {
    if (selectedIndex === null || images.length === 0) return
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
  }

  const handleNext = () => {
    if (selectedIndex === null || images.length === 0) return
    setSelectedIndex((selectedIndex + 1) % images.length)
  }

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <section
        aria-labelledby="gallery-page-heading"
        className="relative overflow-hidden pt-2 pb-16 sm:pt-4 sm:pb-20 lg:pb-24"
      >
        <div className="mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-16 xl:px-[104px]">
          <div className="relative mx-auto flex max-w-[1220px] flex-col items-center py-6 text-center sm:py-10 lg:py-12">
            <Image
              src="/gallery/Frame 14.png"
              alt=""
              width={320}
              height={196}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -left-26 hidden w-[210px] -translate-y-1/2 select-none lg:block xl:w-[360px]"
            />

            <Image
              src="/gallery/Frame 15.png"
              alt=""
              width={320}
              height={196}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -right-26 hidden w-[210px] -translate-y-1/2 select-none lg:block xl:w-[360px]"
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative z-10 flex max-w-[520px] flex-col items-center"
            >
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#267D32] uppercase sm:text-[13px]">
                {t.galleryPage.eyebrow}
              </p>

              <h1
                id="gallery-page-heading"
                className="mt-2 font-serif text-[42px] leading-[1.08] font-medium text-[#1A3419] sm:text-[52px] lg:text-[84px]"
              >
                {t.galleryPage.heading}
              </h1>

              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#1A3419]/75 sm:text-[26px]">
                {t.galleryPage.subtitle}
              </p>

              <span
                aria-hidden="true"
                className="mt-4 block h-[2px] w-[46px] rounded-full bg-[#267D32]"
              />
            </motion.div>
          </div>

          {isLoading ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-10 lg:gap-5">
              {[0, 1, 2, 3, 4].map((skeleton) => (
                <div
                  key={skeleton}
                  className={`h-[260px] animate-pulse rounded-[15px] bg-[#E5F2C5]/40 sm:h-[300px] lg:h-[384px] ${getGridSpanClass(skeleton)}`}
                />
              ))}
            </div>
          ) : images.length > 0 ? (
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              animate="visible"
              viewport={MOTION_VIEWPORT}
              className="relative left-1/2 mt-6 grid w-screen max-w-[97vw] -translate-x-1/2 grid-cols-1 gap-[10px] px-3 sm:grid-cols-2 sm:px-4 lg:grid-cols-10"
            >
              {images.map((item, index) => {
                const src = resolveMediaUrl(item.imageUrl)
                if (!src) return null
                const isRemote = /^https?:\/\//i.test(src)

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    variants={staggerItemVariants}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`${t.galleryPage.openImagePrefix} ${index + 1}`}
                    className={`group relative h-[260px] w-full overflow-hidden rounded-[15px] text-left sm:h-[300px] lg:h-[432px] ${getGridSpanClass(index)}`}
                  >
                    <Image
                      src={src}
                      alt={`${t.galleryPage.imageAltPrefix} ${index + 1}`}
                      fill
                      unoptimized={isRemote}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-black/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span className="absolute right-3.5 bottom-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1A3419] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                      <FiMaximize2 size={15} aria-hidden="true" />
                    </span>
                  </motion.button>
                )
              })}
            </motion.div>
          ) : (
            <div className="mt-6 rounded-3xl border border-[#1A3419]/10 bg-[#F6F3EC] px-6 py-12 text-center">
              <p className="text-[15px] text-[#1A3419]/75">
                {t.galleryPage.empty}
              </p>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {activeItem && activeUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A3419]/90 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setSelectedIndex(null)}
          >
            <div
              className="relative w-full max-w-4xl"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label={t.galleryPage.closeAria}
                onClick={() => setSelectedIndex(null)}
                className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <FiX size={20} />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-black/40 shadow-2xl">
                <Image
                  src={activeUrl}
                  alt={t.galleryPage.lightboxLabel}
                  fill
                  unoptimized={/^https?:\/\//i.test(activeUrl)}
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>

              {images.length > 1 && (
                <div className="mt-4 flex items-center justify-between text-white">
                  <button
                    type="button"
                    aria-label={t.galleryPage.prevAria}
                    onClick={handlePrev}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
                  >
                    <FiChevronLeft size={20} />
                  </button>
                  <span className="text-sm font-medium text-white/85">
                    {(selectedIndex ?? 0) + 1} / {images.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={handleNext}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25"
                  >
                    <FiChevronRight size={20} />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
