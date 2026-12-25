'use client'

import Image from 'next/image'
import { useState } from 'react'
import { FiImage } from 'react-icons/fi'
import { getTranslations } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'

interface PackageGalleryProps {
  packageName: string
  primaryImage?: string
  images?: Array<{ imageUrl: string }>
  local?: string
}

export function PackageGallery({
  packageName,
  primaryImage,
  images = [],
  local = 'en',
}: PackageGalleryProps) {
  const t = getTranslations(local)
  const [failedUrls, setFailedUrls] = useState<Record<string, true>>({})

  const galleryUrls = (() => {
    const urls: string[] = []
    const primary = resolveMediaUrl(primaryImage)
    if (primary && !failedUrls[primary]) urls.push(primary)

    for (const img of images) {
      const resolved = resolveMediaUrl(img.imageUrl)
      if (resolved && !failedUrls[resolved] && !urls.includes(resolved)) {
        urls.push(resolved)
      }
    }

    return urls
  })()

  const [selectedIndex, setSelectedIndex] = useState(0)
  const mainSrc = galleryUrls[selectedIndex] ?? galleryUrls[0]
  const thumbnails = galleryUrls.slice(0, 6)

  const handleImageError = (url: string) => {
    setFailedUrls((prev) => ({ ...prev, [url]: true }))
  }

  if (!mainSrc) {
    return (
      <div className="mt-7 flex h-[280px] w-full flex-col items-center justify-center gap-2.5 rounded-[22px] border border-[#1A3419]/10 bg-white/75 text-sm text-[#1A3419]/60 sm:h-[360px]">
        <FiImage size={32} aria-hidden="true" />
        <span>{t.media.noImage}</span>
      </div>
    )
  }

  return (
    <div className="mt-7 grid grid-cols-1 gap-3.5 lg:grid-cols-12">
      <div className="relative h-[280px] overflow-hidden rounded-[22px] bg-[#E5F2C5]/35 shadow-[0_14px_34px_rgba(26,52,25,0.08)] sm:h-[380px] lg:col-span-7 lg:h-[420px]">
        <Image
          src={mainSrc}
          alt={packageName}
          fill
          preload
          unoptimized={/^https?:\/\//i.test(mainSrc)}
          sizes="(max-width: 1024px) 100vw, 58vw"
          onError={() => handleImageError(mainSrc)}
          className="object-cover object-center"
        />
      </div>

      {thumbnails.length > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:col-span-5 lg:grid-cols-2 lg:grid-rows-3">
          {thumbnails.map((src, index) => {
            const isSelected = index === selectedIndex
            return (
              <button
                key={`${src}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${packageName} photo ${index + 1}`}
                className={`relative h-24 overflow-hidden rounded-[14px] bg-[#E5F2C5]/35 transition-all lg:h-full ${
                  isSelected
                    ? 'ring-2 ring-[#267D32] ring-offset-2 ring-offset-[#F8F8EF]'
                    : 'opacity-85 hover:opacity-100'
                }`}
              >
                <Image
                  src={src}
                  alt={`${packageName} thumbnail ${index + 1}`}
                  fill
                  unoptimized={/^https?:\/\//i.test(src)}
                  sizes="(max-width: 1024px) 33vw, 18vw"
                  onError={() => handleImageError(src)}
                  className="object-cover object-center"
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
