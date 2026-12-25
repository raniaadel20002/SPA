'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import type { Blog } from '@/features/blogs'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'

interface BlogCardProps {
  blog: Blog
  local: string
  fallbackImageIndex?: number
  notchBgClassName?: string
  buttonClassName?: string
  heightClassName?: string
}

const FALLBACK_BLOG_IMAGES = [
  '/home/blog/a6f2f46d641771306abf3b08ad257a5f9edc458f.png',
  '/home/blog/52c86db7dc70da1dabc030e526a657f1e2f5ad4d.png',
  '/home/blog/94ef6ff9e957e342f01b0b3fe86db9dfa14b9abf.png',
] as const

export function BlogCard({
  blog,
  local,
  fallbackImageIndex = 0,
  notchBgClassName = 'bg-[#1A3419]',
  buttonClassName = 'bg-[#F8F8EF] group-hover:bg-[#E5F2C5]',
  heightClassName = 'h-[380px] sm:h-[400px]',
}: BlogCardProps) {
  const resolvedImage = resolveMediaUrl(blog.imageUrl)
  const fallbackImage =
    FALLBACK_BLOG_IMAGES[fallbackImageIndex % FALLBACK_BLOG_IMAGES.length]
  const [imageFailed, setImageFailed] = useState(false)
  const imageSrc =
    resolvedImage && !imageFailed ? resolvedImage : fallbackImage
  const isRemote = /^https?:\/\//i.test(imageSrc)

  return (
    <Link
      href={`/${local}/blogs/${blog.id}`}
      className={`group relative block overflow-hidden rounded-[24px] ${heightClassName}`}
    >
      <Image
        src={imageSrc}
        alt={blog.title}
        fill
        unoptimized={isRemote}
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 392px"
        onError={() => setImageFailed(true)}
        className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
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
          <span>Read More</span>
          <FiArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
