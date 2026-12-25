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
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'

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
              className="pointer-events-none absolute top-1/2 left-0 hidden w-[210px] -translate-y-1/2 select-none lg:block xl:w-[270px]"
            />

            <Image
              src="/gallery/Frame 15.png"
              alt=""
              width={320}
              height={196}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-0 hidden w-[210px] -translate-y-1/2 select-none lg:block xl:w-[270px]"
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative z-10 flex max-w-[520px] flex-col items-center"
            >
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#267D32] uppercase sm:text-[11.5px]">
                LOTUS SPA · HURGHADA
              </p>

              <h1
                id="gallery-page-heading"
                className="mt-2 font-serif text-[42px] leading-[1.08] font-normal text-[#1A3419] sm:text-[52px] lg:text-[60px]"
              >
                Our Gallery
              </h1>

              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#1A3419]/75 sm:text-[16px]">
                A glimpse into your wellness journey
              </p>

              <span
                aria-hidden="true"
                className="mt-4 block h-[2px] w-10 rounded-full bg-[#267D32]"
              />
            </motion.div>
          </div>

          {isLoading ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-10 lg:gap-5">
              {[0, 1, 2, 3, 4].map((skeleton) => (
                <div
                  key={skeleton}
                  className={`h-[260px] animate-pulse rounded-[18px] bg-[#E5F2C5]/40 sm:h-[300px] lg:h-[340px] ${getGridSpanClass(skeleton)}`}
                />
              ))}
            </div>
          ) : images.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-10 lg:gap-5">
              {images.map((item, index) => {
                const src = resolveMediaUrl(item.imageUrl)
                if (!src) return null
                const isRemote = /^https?:\/\//i.test(src)

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`Open gallery image ${index + 1}`}
                    className={`group relative h-[260px] w-full overflow-hidden rounded-[18px] bg-[#E5F2C5]/30 text-left shadow-[0_10px_24px_rgba(26,52,25,0.08)] transition-transform duration-300 hover:-translate-y-1 sm:h-[300px] lg:h-[345px] ${getGridSpanClass(index)}`}
                  >
                    <Image
                      src={src}
                      alt={`Lotus Spa Hurghada gallery photo ${index + 1}`}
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
                  </button>
                )
              })}
            </div>
          ) : (
            <div className="mt-6 rounded-3xl border border-[#1A3419]/10 bg-[#F6F3EC] px-6 py-12 text-center">
              <p className="text-[15px] text-[#1A3419]/75">
                No gallery photos are currently available.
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
                aria-label="Close image preview"
                onClick={() => setSelectedIndex(null)}
                className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <FiX size={20} />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-black/40 shadow-2xl">
                <Image
                  src={activeUrl}
                  alt="Lotus Spa Hurghada gallery preview"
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
                    aria-label="Previous image"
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
