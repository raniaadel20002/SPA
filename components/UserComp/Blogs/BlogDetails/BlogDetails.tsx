'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { FiChevronRight, FiImage, FiLink2, FiShare2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { BlogCard } from '@/components/UserComp/Home/Blogs/BlogCard'
import { useBlog, useResolveBlogIdBySlug } from '@/features/blogs'
import { usePrograms } from '@/features/programs'
import { getTranslations, normalizeLocale } from '@/shared/i18n'
import { sortByDisplayOrder } from '@/shared/utils/displayOrder'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { matchesSlug, toSlug } from '@/shared/utils/slug'

interface BlogDetailsProps {
  local?: string
  slug: string
}

function formatCurrency(currencyName?: string): string {
  const trimmed = currencyName?.trim()
  if (!trimmed) return '€'
  if (trimmed.toUpperCase() === 'EUR') return '€'
  return trimmed
}

export function BlogDetails({ local = 'en', slug }: BlogDetailsProps) {
  const router = useRouter()
  const activeLocale = normalizeLocale(local)
  const t = getTranslations(activeLocale)

  const [coverFailed, setCoverFailed] = useState(false)
  const [activeSectionId, setActiveSectionId] = useState<number | null>(null)

  const {
    id: blogId,
    numericId,
    isResolving,
    primaryData: relatedData,
  } = useResolveBlogIdBySlug(slug, activeLocale)

  const isValidId = blogId > 0

  const { data: blogData, isLoading: isDetailLoading } = useBlog(
    { id: blogId, acceptLanguage: activeLocale },
    { enabled: isValidId }
  )

  const isLoading = isResolving || (isValidId && isDetailLoading)
  const { data: programsData } = usePrograms({
    PageNumber: 1,
    PageSize: 1,
    includeInactive: false,
    acceptLanguage: activeLocale,
  })

  const blog = blogData?.data ?? null

  useEffect(() => {
    if (numericId !== null || !blog?.title) return
    if (matchesSlug(blog.title, slug)) return
    router.replace(`/${local}/blogs/${toSlug(blog.title)}`, {
      scroll: false,
    })
  }, [blog?.title, local, numericId, router, slug])
  const sections = useMemo(() => {
    if (!blog?.blogSections) return []
    return [...blog.blogSections].sort(
      (a, b) => a.sectionNumber - b.sectionNumber
    )
  }, [blog])

  const relatedBlogs = useMemo(() => {
    const items = relatedData?.data ?? []
    return items.filter((item) => item.id !== blogId).slice(0, 3)
  }, [relatedData, blogId])

  const featuredProgram = useMemo(
    () => sortByDisplayOrder(programsData?.data ?? [])[0] ?? null,
    [programsData?.data]
  )
  const resolvedCover = resolveMediaUrl(blog?.imageUrl)
  const coverSrc = resolvedCover && !coverFailed ? resolvedCover : null
  const isRemoteCover = Boolean(coverSrc && /^https?:\/\//i.test(coverSrc))
  const highlightedSectionId = activeSectionId ?? sections[0]?.id ?? null

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success(t.blogDetails.linkCopied, { position: 'top-center' })
    } catch {
      toast.error(t.blogDetails.copyLinkAria, { position: 'top-center' })
    }
  }

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share && blog) {
      try {
        await navigator.share({
          title: blog.title,
          url: window.location.href,
        })
        return
      } catch {
        // User cancelled or share failed; fall back to copy
      }
    }
    await handleCopyLink()
  }

  const scrollToSection = (sectionId: number) => {
    setActiveSectionId(sectionId)
    const element = document.getElementById(`blog-section-${sectionId}`)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <div className="mx-auto max-w-[1640px] px-5 pt-4 pb-16 sm:px-8 sm:pt-6 sm:pb-20 lg:px-16 lg:pb-24 xl:px-[104px]">
        {isLoading ? (
          <div className="space-y-6 py-8">
            <div className="h-6 w-56 animate-pulse rounded-full bg-[#E5F2C5]/50" />
            <div className="h-24 w-3/4 animate-pulse rounded-2xl bg-[#E5F2C5]/40" />
            <div className="h-[360px] w-full animate-pulse rounded-[24px] bg-[#E5F2C5]/40 sm:h-[460px]" />
          </div>
        ) : !isValidId || !blog ? (
          <div className="my-12 rounded-3xl border border-[#1A3419]/10 bg-[#F6F3EC] px-6 py-16 text-center">
            <h1 className="font-serif text-[36px] text-[#1A3419]">
              {t.blogDetails.notFoundTitle}
            </h1>
            <p className="mt-2 text-[15px] text-[#1A3419]/75">
              {t.blogDetails.notFoundDescription}
            </p>
            <Link
              href={`/${local}/blogs`}
              className="mt-6 inline-flex h-11 items-center rounded-full bg-[#267D32] px-7 text-sm font-medium text-white transition-colors hover:bg-[#1A3419]"
            >
              {t.blogDetails.backToBlogs}
            </Link>
          </div>
        ) : (
          <>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-[#1A3419]/65"
            >
              <Link href={`/${local}`} className="hover:text-[#267D32]">
                {t.blogDetails.breadcrumbHome}
              </Link>
              <FiChevronRight size={13} aria-hidden="true" />
              <Link href={`/${local}/blogs`} className="hover:text-[#267D32]">
                {t.blogDetails.breadcrumbBlogs}
              </Link>
              <FiChevronRight size={13} aria-hidden="true" />
              <span className="font-medium text-[#267D32]">{blog.title}</span>
            </nav>

            <motion.header
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-start"
            >
              <div className="max-w-[820px]">
                <h1 className="font-serif text-[36px] leading-[1.08] font-normal text-[#1A3419] sm:text-[48px] lg:text-[56px]">
                  {blog.title}
                </h1>
                {blog.content && (
                  <p className="mt-4 text-[15.5px] leading-[1.68] text-[#1A3419]/80 sm:text-[17px]">
                    {blog.content}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2.5 self-start pt-1">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1A3419]/60 uppercase">
                  {t.blogDetails.share}
                </span>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label={t.blogDetails.shareAria}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1A3419]/15 bg-white/80 text-[#1A3419] transition-colors hover:border-[#267D32] hover:bg-white"
                >
                  <FiShare2 size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label={t.blogDetails.copyLinkAria}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1A3419]/15 bg-white/80 text-[#1A3419] transition-colors hover:border-[#267D32] hover:bg-white"
                >
                  <FiLink2 size={15} aria-hidden="true" />
                </button>
              </div>
            </motion.header>

            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[24px] bg-[#E5F2C5]/30 shadow-[0_14px_34px_rgba(26,52,25,0.1)] lg:h-[480px] lg:aspect-auto">
              {coverSrc ? (
                <Image
                  src={coverSrc}
                  alt={blog.title}
                  fill
                  preload
                  unoptimized={isRemoteCover}
                  sizes="(max-width: 1440px) 100vw, 1200px"
                  onError={() => setCoverFailed(true)}
                  className="object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-[#1A3419]/10 bg-white/75 text-sm text-[#1A3419]/60">
                  <FiImage size={32} aria-hidden="true" />
                  <span>{t.media.noImage}</span>
                </div>
              )}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
              <article className="space-y-9 lg:col-span-8">
                {sections.length > 0 ? (
                  sections.map((section) => {
                    const sectionImg = resolveMediaUrl(section.imageUrl)
                    return (
                      <section
                        key={section.id}
                        id={`blog-section-${section.id}`}
                        className="scroll-mt-28"
                      >
                        <h2 className="font-serif text-[28px] leading-[1.2] font-normal text-[#1A3419] sm:text-[34px]">
                          {section.sectionNumber}. {section.title}
                        </h2>
                        <p className="mt-3.5 text-[15px] leading-[1.75] whitespace-pre-line text-[#1A3419]/80 sm:text-[15.5px]">
                          {section.content}
                        </p>
                        {sectionImg && (
                          <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#E5F2C5]/30">
                            <Image
                              src={sectionImg}
                              alt={section.title}
                              fill
                              unoptimized={/^https?:\/\//i.test(sectionImg)}
                              sizes="(max-width: 1024px) 100vw, 760px"
                              className="object-cover object-center"
                            />
                          </div>
                        )}
                      </section>
                    )
                  })
                ) : (
                  <div className="rounded-2xl border border-[#1A3419]/10 bg-white/75 p-6 text-sm text-[#1A3419]/70">
                    {t.blogDetails.emptySections}
                  </div>
                )}
              </article>

              <aside className="space-y-6 lg:col-span-4">
                <div className="space-y-6 lg:sticky lg:top-28">
                  <div className="rounded-[20px] border border-[#1A3419]/12 bg-white/60 p-6">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#1A3419]/60 uppercase">
                      {t.blogDetails.onThisPage}
                    </p>
                    {sections.length > 0 ? (
                      <ul className="mt-3.5 space-y-1.5">
                        {sections.map((section) => {
                          const isCurrent = highlightedSectionId === section.id
                          return (
                            <li key={section.id}>
                              <button
                                type="button"
                                onClick={() => scrollToSection(section.id)}
                                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
                                  isCurrent
                                    ? 'bg-[#E5F2C5] font-semibold text-[#1A3419]'
                                    : 'text-[#1A3419]/75 hover:bg-[#E5F2C5]/40 hover:text-[#1A3419]'
                                }`}
                              >
                                <span className="text-[11.5px] opacity-65">
                                  {String(section.sectionNumber).padStart(
                                    2,
                                    '0'
                                  )}
                                </span>
                                <span className="line-clamp-1">
                                  {section.title}
                                </span>
                              </button>
                            </li>
                          )
                        })}
                      </ul>
                    ) : (
                      <p className="mt-3 text-xs text-[#1A3419]/60">
                        {t.blogDetails.emptySections}
                      </p>
                    )}
                  </div>

                  <div className="rounded-[20px] bg-[#1A3419] p-6 text-white shadow-[0_14px_32px_rgba(26,52,25,0.18)]">
                    <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#BDE64A] uppercase">
                      {t.blogDetails.bookThisRitual}
                    </p>
                    {featuredProgram ? (
                      <>
                        <h3 className="mt-2 font-serif text-[28px] leading-[1.15] font-normal text-white">
                          {featuredProgram.name}
                        </h3>
                        {featuredProgram.description && (
                          <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.55] text-white/80">
                            {featuredProgram.description}
                          </p>
                        )}
                        <p className="mt-4 text-[13.5px] font-medium text-white/90">
                          {t.blogDetails.from}{' '}
                          {formatCurrency(featuredProgram.currencyName)}{' '}
                          {featuredProgram.price}
                          {featuredProgram.durationValueMinutes
                            ? ` · ${featuredProgram.durationValueMinutes} ${t.packageDetails.minUnit}`
                            : ''}
                        </p>
                        <Link
                          href={`/${local}/programs/${toSlug(featuredProgram.name)}`}
                          className="mt-4 flex h-11 w-full items-center justify-center rounded-full bg-[#BDE64A] text-[12.5px] font-bold tracking-[0.1em] text-[#1A3419] uppercase transition-colors hover:bg-[#E5F2C5]"
                        >
                          {t.blogDetails.bookNow}
                        </Link>
                      </>
                    ) : (
                      <p className="mt-3 text-sm text-white/80">
                        {t.blogDetails.emptyFeaturedProgram}
                      </p>
                    )}
                  </div>
                </div>
              </aside>
            </div>

            <section
              aria-labelledby="related-posts-heading"
              className="mt-16 sm:mt-20"
            >
              <div className="flex flex-col items-center text-center">
                <h2
                  id="related-posts-heading"
                  className="font-serif text-[36px] leading-[1.1] font-normal text-[#1A3419] sm:text-[44px]"
                >
                  {t.blogDetails.moreArticles}
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-3 block h-[2px] w-10 rounded-full bg-[#8DB838]"
                />
              </div>

              {relatedBlogs.length > 0 ? (
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {relatedBlogs.map((item, index) => (
                    <BlogCard
                      key={item.id}
                      blog={item}
                      local={local}
                      fallbackImageIndex={index}
                      notchBgClassName="bg-[#F8F8EF]"
                      buttonClassName="border border-[#1A3419]/15 bg-white group-hover:bg-[#E5F2C5]"
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-8 rounded-3xl border border-[#1A3419]/10 bg-[#F6F3EC] px-6 py-10 text-center">
                  <p className="text-[15px] text-[#1A3419]/75">
                    {t.blogDetails.emptyRelated}
                  </p>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  )
}
