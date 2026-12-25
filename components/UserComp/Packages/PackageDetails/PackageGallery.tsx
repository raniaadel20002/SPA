'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { PackageMediaImage } from '@/features/packages'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'

interface PackageGalleryProps {
  packageName: string
  primaryImage?: string
  images?: PackageMediaImage[]
}

const DEFAULT_IMAGE = '/home/hero/default.png'

export function PackageGallery({
  packageName,
  primaryImage,
  images = [],
}: PackageGalleryProps) {
  const galleryUrls = (() => {
    const urls: string[] = []
    const primary = resolveMediaUrl(primaryImage)
    if (primary) urls.push(primary)

    for (const img of images) {
      const resolved = resolveMediaUrl(img.imageUrl)
      if (resolved && !urls.includes(resolved)) {
        urls.push(resolved)
      }
    }

    return urls.length > 0 ? urls : [DEFAULT_IMAGE]
  })()

  const [selectedIndex, setSelectedIndex] = useState(0)
  const mainSrc = galleryUrls[selectedIndex] ?? galleryUrls[0] ?? DEFAULT_IMAGE
  const thumbnails = galleryUrls.slice(0, 6)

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
