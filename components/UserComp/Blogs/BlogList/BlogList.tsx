'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { FiChevronRight, FiSearch } from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { BlogCard } from '@/components/UserComp/Home/Blogs/BlogCard'
import { useBlogs } from '@/features/blogs'
import { getTranslations } from '@/shared/i18n'
import {
  MOTION_VIEWPORT,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/shared/utils/motion'

interface BlogListProps {
  local?: string
}

export function BlogList({ local = 'en' }: BlogListProps) {
  const t = getTranslations(local)
  const [searchQuery, setSearchQuery] = useState('')
  const { data, isLoading } = useBlogs({ acceptLanguage: local })

  const blogs = useMemo(() => {
    const items = data?.data ?? []
    const query = searchQuery.trim().toLowerCase()
    if (!query) return items
    return items.filter(
      (blog) =>
        blog.title.toLowerCase().includes(query) ||
        blog.content.toLowerCase().includes(query) ||
        blog.blogSections?.some(
          (section) =>
            section.title.toLowerCase().includes(query) ||
            section.content.toLowerCase().includes(query)
        )
    )
  }, [data, searchQuery])

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <section className="relative flex min-h-[500px] w-full items-start overflow-hidden bg-[#F8F8EF] sm:min-h-[460px] sm:items-center lg:min-h-[565px]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/Blogs/responsive.png"
            alt="Relaxing spa head massage at Lotus Spa Hurghada"
            fill
            preload
            sizes="100vw"
            className="object-cover sm:hidden"
          />
          <Image
            src="/Blogs/1b0f4bb62a4d81522db4a6e64b0cc8067a1c30a0.png"
            alt="Relaxing spa head massage at Lotus Spa Hurghada"
            fill
            preload
            sizes="100vw"
            className="hidden object-cover sm:block"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1640px] px-5 pt-10 pb-56 sm:px-8 sm:py-16 lg:px-16 xl:px-[104px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="max-w-[590px]"
          >
            <div className="flex items-center gap-3.5">
              <span className="h-[1.5px] w-5 bg-[#267D32]" />
              <p className="text-[6.94px] font-bold tracking-[0.22em] text-[#267D32] uppercase sm:text-[11.5px]">
                {t.blogsPage.eyebrow}
              </p>
            </div>

            <h1 className="mt-3.5 font-serif text-[35px] leading-[1.04] font-medium text-[#1A3419] sm:text-[54px] lg:text-[66px]">
              {t.blogsPage.headingBefore}
              <span className="block text-[#267D32] italic">
                {t.blogsPage.headingAccent}
              </span>
            </h1>

            <p className="mt-2 max-w-[465px] text-[10px] leading-[1.6] text-[#1A3419]/70 sm:text-[16px]">
              {t.blogsPage.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <section
        aria-label="Blog articles"
        className="mx-auto max-w-[1640px] px-5 pt-6 pb-16 sm:px-8 sm:pb-20 lg:px-16 lg:pb-24 xl:px-[104px]"
      >
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-center gap-1.5 text-[12.5px] text-[#1A3419]/65"
        >
          <Link href={`/${local}`} className="hover:text-[#267D32] font-semibold">
            {t.blogsPage.breadcrumbHome}
          </Link>
          <FiChevronRight size={13} aria-hidden="true" />
          <span className="font-bold text-[#1A3419]">
            {t.blogsPage.breadcrumbBlogs}
          </span>
        </nav>

        <div className="mt-5">
          <div className="relative">
            <FiSearch
              size={17}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-[#1A3419]/80"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.blogsPage.searchPlaceholder}
              aria-label={t.blogsPage.searchAria}
              className="h-12 w-full rounded-full border border-[#D9D0BB] bg-[#F6F3EC] pr-5 pl-12 text-[14px] text-[#1A3419] placeholder:text-[#888888] focus:border-[#267D32] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((skeleton) => (
              <div
                key={skeleton}
                className="h-[400px] animate-pulse rounded-[22px] bg-[#E5F2C5]/40 sm:h-[450px] lg:h-[486px]"
              />
            ))}
          </div>
        ) : blogs.length > 0 ? (
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            viewport={MOTION_VIEWPORT}
            className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {blogs.map((blog, index) => (
              <motion.div key={blog.id} variants={staggerItemVariants}>
                <BlogCard
                  blog={blog}
                  local={local}
                  fallbackImageIndex={index}
                  notchBgClassName="bg-[#F8F8EF]"
                  buttonClassName="border border-[#1A3419]/15 bg-white group-hover:bg-[#E5F2C5]"
                  heightClassName="h-[400px] sm:h-[450px] lg:h-[486px]"
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="mt-7 rounded-3xl border border-[#1A3419]/10 bg-[#F6F3EC] px-6 py-12 text-center">
            <p className="text-[15px] text-[#1A3419]/75">
              {t.blogsPage.empty}
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
