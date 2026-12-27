'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  FiChevronRight,
  FiMinus,
  FiPlus,
  FiStar,
  FiX,
} from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { PackageBookingSidebar } from '@/components/UserComp/Packages/PackageDetails/PackageBookingSidebar'
import { PackageGallery } from '@/components/UserComp/Packages/PackageDetails/PackageGallery'
import {
  useProgram,
  useProgramFAQs,
  useResolveProgramIdBySlug,
} from '@/features/programs'
import { useProgramReviewAverage } from '@/features/reviews'
import { resolveProgramIconSrc } from '@/shared/constants/programIcons'
import { getTranslations, normalizeLocale } from '@/shared/i18n'
import { matchesSlug, toSlug } from '@/shared/utils/slug'
import { ProgramReviewsSection } from './ProgramReviewsSection'

interface ProgramDetailsContentProps {
  slug: string
  local?: string
}

function formatCurrency(currencyName?: string): string {
  const trimmed = currencyName?.trim()
  if (!trimmed) return '€'
  if (trimmed.toUpperCase() === 'EUR') return '€'
  return trimmed
}

export function ProgramDetailsContent({
  slug,
  local = 'en',
}: ProgramDetailsContentProps) {
  const router = useRouter()
  const activeLocale = normalizeLocale(local)
  const t = getTranslations(activeLocale)
  const {
    id: programId,
    numericId,
    isResolving,
  } = useResolveProgramIdBySlug(slug, activeLocale)

  const {
    data,
    isLoading: isDetailLoading,
    isError,
  } = useProgram(
    {
      id: programId,
      acceptLanguage: activeLocale,
    },
    { enabled: programId > 0 }
  )
  const { data: faqsData } = useProgramFAQs(
    {
      ProgramId: programId,
      PageNumber: 1,
      PageSize: 50,
      acceptLanguage: activeLocale,
    },
    { enabled: programId > 0 }
  )
  const { data: averageData } = useProgramReviewAverage(programId, {
    enabled: programId > 0,
  })

  const isLoading = isResolving || (programId > 0 && isDetailLoading)

  const [openFaqId, setOpenFaqId] = useState<number | null>(null)
  const program = data?.data
  const faqs = faqsData?.data ?? []

  useEffect(() => {
    if (numericId !== null || !program?.name) return
    if (matchesSlug(program.name, slug)) return
    router.replace(`/${local}/programs/${toSlug(program.name)}`, {
      scroll: false,
    })
  }, [local, numericId, program?.name, router, slug])

  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-[#F8F8EF]">
        <Navbar local={local} />
        <div className="mx-auto max-w-[1640px] px-5 pt-6 pb-20 sm:px-8 lg:px-16 xl:px-[104px]">
          <div className="h-10 w-72 animate-pulse rounded-xl bg-[#E5F2C5]/50" />
          <div className="mt-6 h-[420px] w-full animate-pulse rounded-[22px] bg-[#E5F2C5]/40" />
        </div>
      </div>
    )
  }

  if (isError || !program) {
    return (
      <div className="min-h-screen w-full bg-[#F8F8EF]">
        <Navbar local={local} />
        <div className="mx-auto max-w-[1640px] px-5 py-20 text-center sm:px-8 lg:px-16 xl:px-[104px]">
          <h1 className="font-serif text-4xl text-[#1A3419]">
            {t.programDetails.notFoundTitle}
          </h1>
          <p className="mt-3 text-sm text-[#1A3419]/70">
            {t.programDetails.notFoundDescription}
          </p>
          <Link
            href={`/${local}/programs`}
            className="mt-6 inline-flex h-11 items-center rounded-full bg-[#267D32] px-7 text-xs font-semibold text-white hover:bg-[#1A3419]"
          >
            {t.programDetails.backToPrograms}
          </Link>
        </div>
      </div>
    )
  }

  const currency = formatCurrency(program.currencyName)
  const primaryImage =
    program.images?.find((img) => img.isPrimary)?.imageUrl ||
    program.images?.[0]?.imageUrl
  const programIconSrc = resolveProgramIconSrc(program.icon)
  const highlights = (program.highlights ?? []).filter(
    (item) => item.trim().length > 0
  )
  const includes = (program.includes ?? []).filter(
    (item) => item.trim().length > 0
  )
  const excludes = (program.excludes ?? []).filter(
    (item) => item.trim().length > 0
  )
  const averageRate =
    averageData?.data?.averageRate ?? program.averageRating ?? 0
  const totalReviews =
    averageData?.data?.totalReviews ?? program.totalReviews ?? 0

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <div className="mx-auto max-w-[1640px] px-5 pt-4 pb-20 sm:px-8 sm:pt-6 lg:px-16 lg:pb-24 xl:px-[104px]">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#1A3419]/65"
        >
          <Link href={`/${local}`} className="font-semibold hover:text-[#267D32]">
            {t.programDetails.breadcrumbHome}
          </Link>
          <FiChevronRight size={13} aria-hidden="true" />
          <Link href={`/${local}/programs`} className="font-semibold hover:text-[#267D32]">
            {t.programDetails.breadcrumbPrograms}
          </Link>
          <FiChevronRight size={13} aria-hidden="true" />
          <span className="font-bold text-[#1A3419]">{program.name}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mt-4"
        >
          <p className="flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#267D32] uppercase">
            {programIconSrc && (
              <Image
                src={programIconSrc}
                alt=""
                width={18}
                height={18}
                unoptimized={/^https?:\/\//i.test(programIconSrc)}
                className="h-[18px] w-[18px] shrink-0 object-contain"
              />
            )}
            <span>
              {(program.categoryName || t.programDetails.defaultCategory).toUpperCase()}{' '}
              · {t.programDetails.eyebrowLocation}
            </span>
          </p>
          <h1 className="mt-2 font-serif text-[40px] leading-[1.08] font-semibold text-[#1A3419] sm:text-[52px] lg:text-[60px]">
            {program.name}
          </h1>
          {program.description && (
            <p className="mt-3 max-w-[720px] text-[15px] leading-[1.6] text-[#1A3419]">
              {program.description}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#1A3419]">
            {totalReviews > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F2C5] px-3.5 py-1.5">
                <FiStar size={12} className="fill-current text-[#267D32]" />
                <span>
                  {averageRate.toFixed(1)} · {totalReviews}{' '}
                  {totalReviews === 1
                    ? t.reviews.reviewSingular
                    : t.reviews.reviewsPlural}
                </span>
              </span>
            )}
            {program.durationValueMinutes && (
              <span className="inline-flex items-center rounded-full bg-[#E5F2C5] px-3.5 py-1.5">
                {program.durationValueMinutes} {t.packageDetails.minUnit}
              </span>
            )}
            <span className="inline-flex items-center rounded-full bg-[#E5F2C5] px-3.5 py-1.5">
              {t.programDetails.locationPill}
            </span>
          </div>
        </motion.div>

        <PackageGallery
          packageName={program.name}
          primaryImage={primaryImage}
          images={program.images}
          local={local}
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <section aria-labelledby="program-highlights-heading">
              <p className="text-[12px] font-bold tracking-[0.2em] text-[#267D32] uppercase">
                {t.programDetails.highlightsEyebrow}
              </p>
              <h2
                id="program-highlights-heading"
                className="mt-1.5 font-serif text-[32px] font-semibold text-[#1A3419] sm:text-[44px]"
              >
                {t.programDetails.highlightsHeading}
              </h2>
              {highlights.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-[#F6F3EC] px-5 py-5.5"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#BDE64A] text-[#1A3419]">
                        <Image
                          src="/✓.svg"
                          alt="Success"
                          width={10}
                          height={10}
                        />
                      </span>
                      <span className="text-sm font-semibold text-[#1A3419]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-[#1A3419]/10 bg-white/75 p-5 text-sm text-[#1A3419]/65">
                  {t.programDetails.emptyHighlights}
                </div>
              )}
            </section>

            <section aria-labelledby="about-treatment-heading" className="mt-12">
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#267D32] uppercase">
                {t.programDetails.aboutEyebrow}
              </p>
              <h2
                id="about-treatment-heading"
                className="mt-1.5 font-serif text-[32px] font-semibold text-[#1A3419] sm:text-[38px]"
              >
                {t.programDetails.aboutHeading}
              </h2>
              {program.description?.trim() ? (
                <p className="mt-3 text-[15px] leading-[1.7] text-[#1A3419]">
                  {program.description}
                </p>
              ) : (
                <p className="mt-3 text-sm text-[#1A3419]/65">
                  {t.programDetails.emptyDescription}
                </p>
              )}
            </section>

            <section
              aria-labelledby="program-included-heading"
              className="mt-12 rounded-[22px] border-2 border-[#888888]/50 p-6"
            >
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#267D32] uppercase">
                {t.programDetails.inThePriceEyebrow}
              </p>
              <h2
                id="program-included-heading"
                className="mt-1.5 font-serif text-[30px] font-semibold text-[#1A3419]"
              >
                {t.programDetails.whatsIncludedHeading}
              </h2>

              {includes.length > 0 || excludes.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {includes.length > 0 && (
                    <ul className="space-y-2.5 text-sm text-[#1A3419]">
                      {includes.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <Image
                            src="/✓.svg"
                            alt="Success"
                            width={10}
                            height={10}
                            className="mt-1 text-[#38A832]"
                          />
                          <span className="text-[#1A3419]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {excludes.length > 0 && (
                    <div className="rounded-xl bg-[#F6F3EC] p-5">
                      <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#888888] uppercase">
                        {t.programDetails.notIncluded}
                      </p>
                      <ul className="mt-3 space-y-2 text-xs text-[#1A3419]/75">
                        {excludes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <FiX
                              size={14}
                              className="mt-0.5 shrink-0 text-[#888888]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <p className="mt-4 text-sm text-[#1A3419]/65">
                  {t.programDetails.emptyIncluded}
                </p>
              )}
            </section>

            <section aria-labelledby="program-faqs-heading" className="mt-12">
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#267D32] uppercase">
                {t.programDetails.faqEyebrow}
              </p>
              <h2
                id="program-faqs-heading"
                className="mt-1.5 font-serif text-[32px] font-semibold text-[#1A3419] sm:text-[38px]"
              >
                {t.programDetails.faqHeading}
              </h2>

              {faqs.length > 0 ? (
                <div className="mt-5 space-y-3">
                  {faqs.map((faq) => {
                    const isOpen = openFaqId === faq.id
                    return (
                      <div
                        key={faq.id}
                        className="rounded-2xl border border-[#1A3419]/10 bg-white px-5 py-4"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 text-left"
                        >
                          <span className="font-serif text-xl font-semibold text-[#1A3419]">
                            {faq.text}
                          </span>
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E5F2C5] text-[#267D32]">
                            {isOpen ? (
                              <FiMinus size={14} />
                            ) : (
                              <FiPlus size={14} />
                            )}
                          </span>
                        </button>
                        {isOpen && (
                          <p className="mt-3 text-sm leading-relaxed text-[#1A3419]/75">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-[#1A3419]/10 bg-white/75 p-5 text-sm text-[#1A3419]/65">
                  {t.programDetails.emptyFaqs}
                </div>
              )}
            </section>

            <ProgramReviewsSection programId={programId} local={local} />
          </div>

          <div className="lg:col-span-4 lg:self-stretch">
            <PackageBookingSidebar
              entityId={program.id}
              entityKind="program"
              packageName={program.name}
              categoryLabel={program.categoryName}
              imageUrl={primaryImage}
              currency={currency}
              price={program.price}
              priceAfterDiscount={program.price}
              local={local}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
