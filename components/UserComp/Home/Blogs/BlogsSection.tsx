'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useBlogs } from '@/features/blogs'
import { BlogCard } from './BlogCard'

interface BlogsSectionProps {
  local?: string
}

export function BlogsSection({ local = 'en' }: BlogsSectionProps) {
  const { data, isLoading } = useBlogs({
    PageNumber: 1,
    PageSize: 3,
    acceptLanguage: local,
  })

  const blogs = data?.data ?? []

  return (
    <section
      aria-labelledby="blogs-heading"
      className="relative w-full overflow-hidden bg-[#1A3419] py-14 sm:py-16 lg:py-[56px]"
    >
      <div className="mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-16 xl:px-[104px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto flex max-w-[680px] flex-col items-center text-center"
        >
          <h2
            id="blogs-heading"
            className="font-serif text-[38px] leading-[1.08] font-bold text-white sm:text-[50px] lg:text-[56px]"
          >
            Blogs
          </h2>

          <div className="mt-3 flex items-center justify-center gap-3.5">
            <span className="h-px w-14 bg-[#BDE64A]/45 sm:w-20" />
            <Image
              src="/home/blog/blogs-divider-lotus.svg"
              alt=""
              width={20}
              height={20}
              className="h-5 w-5 shrink-0"
            />
            <span className="h-px w-14 bg-[#BDE64A]/45 sm:w-20" />
          </div>

          <p className="mt-3.5 text-[14.5px] leading-[1.6] text-white/85 sm:text-[15.5px]">
            Local tips and wellness guides to help you plan your time in
            Hurghada.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="h-[380px] animate-pulse rounded-[22px] bg-white/10 sm:h-[404px]"
              />
            ))}
          </div>
        ) : blogs.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogs.slice(0, 3).map((blog, index) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                local={local}
                fallbackImageIndex={index}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-white/15 bg-white/5 px-6 py-12 text-center">
            <p className="text-[15px] text-white/80">
              No blog articles are currently available.
            </p>
          </div>
        )}

        <div className="mt-9 flex justify-center">
          <Link
            href={`/${local}/blogs`}
            className="inline-flex h-[48px] items-center justify-center rounded-full border-2 border-white px-12 text-[14.5px] font-bold text-white transition-colors hover:border-[#BDE64A] hover:bg-white/10"
          >
            View more
          </Link>
        </div>
      </div>
    </section>
  )
}
