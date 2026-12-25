'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { FiArrowRight, FiImage } from 'react-icons/fi'
import { useGalleryImages } from '@/features/gallery'
import { getTranslations } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'

interface GallerySectionProps {
  local?: string
}

interface GalleryPhotoTileProps {
  src: string
  alt: string
  sizes: string
  className?: string
  href: string
  noImageLabel: string
}

function GalleryPhotoTile({
  src,
  alt,
  sizes,
  className = '',
  href,
  noImageLabel,
}: GalleryPhotoTileProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const isRemote = /^https?:\/\//i.test(src)

  return (
    <Link
      href={href}
      className={`group relative block overflow-hidden rounded-[22px] bg-[#E5F2C5]/30 shadow-[0_12px_28px_rgba(26,52,25,0.08)] ${className}`}
    >
      {failedSrc === src ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-white/80 text-[#1A3419]/50">
          <FiImage size={26} aria-hidden="true" />
          <span className="text-xs font-medium">{noImageLabel}</span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized={isRemote}
          sizes={sizes}
          onError={() => setFailedSrc(src)}
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
        />
      )}
    </Link>
  )
}

export function GallerySection({ local = 'en' }: GallerySectionProps) {
  const t = getTranslations(local)
  const { data, isLoading } = useGalleryImages()

  const galleryPhotos = useMemo(() => {
    const items = data?.data ?? []
    const ordered = [...items].sort(
      (a, b) => Number(b.isFeatured) - Number(a.isFeatured)
    )

    return ordered
      .map((item, index) => {
        const src = resolveMediaUrl(item.imageUrl)
        if (!src) return null
        return {
          id: item.id,
          src,
          alt:
            t.gallerySection.tileAlts[index] ??
            `${t.galleryPage.imageAltPrefix} ${index + 1}`,
        }
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .slice(0, 5)
  }, [data, t.galleryPage.imageAltPrefix, t.gallerySection.tileAlts])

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
              {t.gallerySection.badge}
            </div>
            <span className="h-px w-12 bg-[#267D32]/35 sm:w-20" />
          </div>

          <h2
            id="gallery-heading"
            className="mt-4 font-serif text-[38px] leading-[1.08] font-normal text-[#1A3419] sm:text-[50px] lg:text-[56px]"
          >
            {t.gallerySection.headingBefore}{' '}
            <span className="text-[#267D32] italic">
              {t.gallerySection.headingAccent}
            </span>
          </h2>

          <p className="mt-3 text-[14.5px] leading-[1.6] text-[#1A3419]/80 sm:text-[16px]">
            {t.gallerySection.subtitle}
          </p>

          <Link
            href={galleryHref}
            className="mt-5 inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#1A3419] px-7 text-[14.5px] font-medium text-white shadow-[0_8px_20px_rgba(26,52,25,0.18)] transition-colors hover:bg-[#267D32]"
          >
            <span>{t.gallerySection.cta}</span>
            <FiArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </motion.div>

        {isLoading ? (
          <div className="mt-9 grid grid-cols-1 gap-4 lg:mt-10 lg:h-[558px] lg:grid-cols-12">
            <div className="h-[340px] animate-pulse rounded-[22px] bg-[#E5F2C5]/50 lg:col-span-3 lg:h-full" />
            <div className="grid grid-cols-2 gap-4 lg:col-span-6 lg:grid-rows-2">
              <div className="col-span-2 h-[220px] animate-pulse rounded-[22px] bg-[#E5F2C5]/50 sm:h-[260px] lg:h-full" />
              <div className="h-[180px] animate-pulse rounded-[22px] bg-[#E5F2C5]/50 sm:h-[220px] lg:h-full" />
              <div className="h-[180px] animate-pulse rounded-[22px] bg-[#E5F2C5]/50 sm:h-[220px] lg:h-full" />
            </div>
            <div className="h-[340px] animate-pulse rounded-[22px] bg-[#E5F2C5]/50 lg:col-span-3 lg:h-full" />
          </div>
        ) : galleryPhotos.length === 0 ? (
          <div className="mt-9 flex flex-col items-center justify-center gap-2.5 rounded-[22px] border border-[#1A3419]/10 bg-white/80 p-10 text-center text-sm text-[#1A3419]/65 lg:mt-10">
            <FiImage size={28} aria-hidden="true" />
            <span>{t.galleryPage.empty}</span>
          </div>
        ) : galleryPhotos.length >= 5 ? (
          <div className="mt-9 grid grid-cols-1 gap-4 lg:mt-10 lg:h-[558px] lg:grid-cols-12">
            <GalleryPhotoTile
              src={galleryPhotos[0].src}
              alt={galleryPhotos[0].alt}
              href={galleryHref}
              noImageLabel={t.media.noImage}
              sizes="(max-width: 1024px) 100vw, 28vw"
              className="h-[340px] lg:col-span-3 lg:h-full"
            />

            <div className="grid grid-cols-2 gap-4 lg:col-span-6 lg:grid-rows-2">
              <GalleryPhotoTile
                src={galleryPhotos[1].src}
                alt={galleryPhotos[1].alt}
                href={galleryHref}
                noImageLabel={t.media.noImage}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="col-span-2 h-[220px] sm:h-[260px] lg:h-full"
              />
              <GalleryPhotoTile
                src={galleryPhotos[2].src}
                alt={galleryPhotos[2].alt}
                href={galleryHref}
                noImageLabel={t.media.noImage}
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="h-[180px] sm:h-[220px] lg:h-full"
              />
              <GalleryPhotoTile
                src={galleryPhotos[3].src}
                alt={galleryPhotos[3].alt}
                href={galleryHref}
                noImageLabel={t.media.noImage}
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="h-[180px] sm:h-[220px] lg:h-full"
              />
            </div>

            <GalleryPhotoTile
              src={galleryPhotos[4].src}
              alt={galleryPhotos[4].alt}
              href={galleryHref}
              noImageLabel={t.media.noImage}
              sizes="(max-width: 1024px) 100vw, 28vw"
              className="h-[340px] lg:col-span-3 lg:h-full"
            />
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
            {galleryPhotos.map((photo) => (
              <GalleryPhotoTile
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                href={galleryHref}
                noImageLabel={t.media.noImage}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="h-[260px] sm:h-[300px]"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
