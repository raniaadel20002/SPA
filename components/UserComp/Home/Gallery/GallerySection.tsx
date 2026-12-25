'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { useGalleryImages } from '@/features/gallery'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'

interface GallerySectionProps {
  local?: string
}

const FALLBACK_GALLERY_IMAGES = [
  {
    src: '/home/gallery/1f0e4db0654646e59f553d28a25880f6ce2b917b.png',
    alt: 'Indoor spa pool and sun loungers',
  },
  {
    src: '/home/gallery/42566846d8771166f7c55c5e5a64f0c37321fa23.png',
    alt: 'Spa towels, plumeria flower, and candle',
  },
  {
    src: '/home/gallery/4b1daa14ac88ca29bd3a06b972b7e3130342bf01.png',
    alt: 'Warm wooden sauna room',
  },
  {
    src: '/home/gallery/84c77e3bfecf1b6247e197513e529332e8eaf60b.png',
    alt: 'Botanical vase, candles, and hot stones',
  },
  {
    src: '/home/gallery/e57758d298f68948c1958aeb4bde2f71fbbc4d2a.png',
    alt: 'Relaxing spa shoulder massage',
  },
] as const

interface GalleryPhotoTileProps {
  src: string
  alt: string
  fallbackSrc: string
  sizes: string
  className?: string
  href: string
}

function GalleryPhotoTile({
  src,
  alt,
  fallbackSrc,
  sizes,
  className = '',
  href,
}: GalleryPhotoTileProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const effectiveSrc = failedSrc === src ? fallbackSrc : src
  const isRemote = /^https?:\/\//i.test(effectiveSrc)

  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden rounded-[22px] bg-[#E5F2C5]/30 shadow-[0_12px_28px_rgba(26,52,25,0.08)] ${className}`}
    >
      <Image
        src={effectiveSrc}
        alt={alt}
        fill
        unoptimized={isRemote}
        sizes={sizes}
        onError={() => setFailedSrc(src)}
        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </Link>
  )
}

export function GallerySection({ local = 'en' }: GallerySectionProps) {
  const { data } = useGalleryImages()

  const gallerySlots = useMemo(() => {
    const items = data?.data ?? []
    const ordered = [...items].sort(
      (a, b) => Number(b.isFeatured) - Number(a.isFeatured)
    )

    return FALLBACK_GALLERY_IMAGES.map((fallback, index) => {
      const remoteUrl = resolveMediaUrl(ordered[index]?.imageUrl)
      return {
        src: remoteUrl ?? fallback.src,
        fallbackSrc: fallback.src,
        alt: fallback.alt,
      }
    })
  }, [data])

  const galleryHref = `/${local}/gallery`

  return (
    <section
      aria-labelledby="gallery-heading"
      className="relative w-full overflow-hidden bg-[#F6F3EC] py-14 sm:py-16 lg:py-[56px]"
    >
      <Image
        src="/home/gallery/091b0f93-13d0-405e-a96b-a8863b42b247 2.svg"
        alt=""
        width={122}
        height={578}
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-0 z-0 hidden w-[78px] select-none sm:block lg:top-31 lg:w-[126px] xl:w-[202px]"
      />

      <div className="relative z-10 mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-16 xl:px-[104px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto flex max-w-[680px] flex-col items-center text-center"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span className="h-px w-12 bg-[#267D32]/35 sm:w-20" />
            <div className="inline-flex h-[38px] items-center rounded-full bg-[#E5F2C5] px-6 text-[11.5px] font-semibold tracking-[0.16em] text-[#1A3419] uppercase">
              OUR GALLERY
            </div>
            <span className="h-px w-12 bg-[#267D32]/35 sm:w-20" />
          </div>

          <h2
            id="gallery-heading"
            className="mt-4 font-serif text-[38px] leading-[1.08] font-normal text-[#1A3419] sm:text-[50px] lg:text-[56px]"
          >
            A World of{' '}
            <span className="text-[#267D32] italic">Relaxation</span>
          </h2>

          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#1A3419]/80 sm:text-[16px]">
            Step inside our spa and experience a journey of tranquility.
          </p>

          <Link
            href={galleryHref}
            className="mt-5 inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#1A3419] px-7 text-[14.5px] font-medium text-white shadow-[0_8px_20px_rgba(26,52,25,0.18)] transition-colors hover:bg-[#267D32]"
          >
            <span>Explore More Photos</span>
            <FiArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </motion.div>

        <div className="mt-9 grid grid-cols-1 gap-4 lg:mt-10 lg:h-[558px] lg:grid-cols-12">
          <GalleryPhotoTile
            src={gallerySlots[0].src}
            fallbackSrc={gallerySlots[0].fallbackSrc}
            alt={gallerySlots[0].alt}
            href={galleryHref}
            sizes="(max-width: 1024px) 100vw, 28vw"
            className="h-[340px] lg:col-span-3 lg:h-full"
          />

          <div className="grid grid-cols-2 gap-4 lg:col-span-6 lg:grid-rows-2">
            <GalleryPhotoTile
              src={gallerySlots[1].src}
              fallbackSrc={gallerySlots[1].fallbackSrc}
              alt={gallerySlots[1].alt}
              href={galleryHref}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="col-span-2 h-[220px] sm:h-[260px] lg:h-full"
            />
            <GalleryPhotoTile
              src={gallerySlots[2].src}
              fallbackSrc={gallerySlots[2].fallbackSrc}
              alt={gallerySlots[2].alt}
              href={galleryHref}
              sizes="(max-width: 1024px) 50vw, 22vw"
              className="h-[180px] sm:h-[220px] lg:h-full"
            />
            <GalleryPhotoTile
              src={gallerySlots[3].src}
              fallbackSrc={gallerySlots[3].fallbackSrc}
              alt={gallerySlots[3].alt}
              href={galleryHref}
              sizes="(max-width: 1024px) 50vw, 22vw"
              className="h-[180px] sm:h-[220px] lg:h-full"
            />
          </div>

          <GalleryPhotoTile
            src={gallerySlots[4].src}
            fallbackSrc={gallerySlots[4].fallbackSrc}
            alt={gallerySlots[4].alt}
            href={galleryHref}
            sizes="(max-width: 1024px) 100vw, 28vw"
            className="h-[340px] lg:col-span-3 lg:h-full"
          />
        </div>
      </div>
    </section>
  )
}
