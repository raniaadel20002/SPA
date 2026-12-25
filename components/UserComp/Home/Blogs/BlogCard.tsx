'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FiArrowRight, FiImage } from 'react-icons/fi'
import type { Blog } from '@/features/blogs'
import { getTranslations } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { subtleCardHoverTap } from '@/shared/utils/motion'
import { toSlug } from '@/shared/utils/slug'

interface BlogCardProps {
  blog: Blog
  local: string
  fallbackImageIndex?: number
  notchBgClassName?: string
  buttonClassName?: string
  heightClassName?: string
}

export function BlogCard({
  blog,
  local,
  notchBgClassName = 'bg-[#1A3419]',
  buttonClassName = 'bg-[#F8F8EF] group-hover:bg-[#E5F2C5]',
  heightClassName = 'h-[380px] sm:h-[400px]',
}: BlogCardProps) {
  const t = getTranslations(local)
  const resolvedImage = resolveMediaUrl(blog.imageUrl)
  const [imageFailed, setImageFailed] = useState(false)
  const imageSrc = resolvedImage && !imageFailed ? resolvedImage : null
  const isRemote = Boolean(imageSrc && /^https?:\/\//i.test(imageSrc))

  return (
    <motion.div {...subtleCardHoverTap}>
      <Link
        href={`/${local}/blogs/${toSlug(blog.title)}`}
        className={`group relative block overflow-hidden rounded-[24px] bg-[#1A3419] ${heightClassName}`}
      >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={blog.title}
          fill
          unoptimized={isRemote}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 392px"
          onError={() => setImageFailed(true)}
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full flex-col items-center justify-center gap-2 pb-20 text-white/45"
        >
          <FiImage size={28} />
          <span className="text-xs font-medium">{t.media.noImage}</span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.04)_44%,rgba(0,0,0,0.51)_66%,rgba(0,0,0,0.87)_100%)]"
      />

      <div className="absolute right-[142px] bottom-5 left-6 z-10 sm:right-[154px]">
        <h3 className="line-clamp-2 font-serif text-[25px] leading-[1.15] font-bold text-white sm:text-[27px]">
          {blog.title}
        </h3>
      </div>

      <div
        className={`absolute right-0 bottom-0 z-10 rounded-tl-[24px] pt-2.5 pl-2.5 ${notchBgClassName}`}
      >
        <span
          className={`inline-flex h-[44px] items-center justify-center gap-2 rounded-full px-5 text-[13px] font-bold text-[#1A3419] transition-colors ${buttonClassName}`}
        >
          <span>{t.blogsSection.readMore}</span>
          <FiArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>
    </Link>
    </motion.div>
  )
}
