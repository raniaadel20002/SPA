'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { FiCheck, FiChevronRight, FiImage, FiMinus, FiPlus, FiStar, FiX } from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import {
  enrichPackagePrograms,
  usePackage,
  usePackageFAQs,
  useResolvePackageIdBySlug,
} from '@/features/packages'
import { usePrograms } from '@/features/programs'
import { usePackageReviewAverage } from '@/features/reviews'
import { resolveProgramIconSrc } from '@/shared/constants/programIcons'
import { getTranslations, normalizeLocale } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { matchesSlug, toSlug } from '@/shared/utils/slug'
import { PackageBookingSidebar } from './PackageBookingSidebar'
import { PackageGallery } from './PackageGallery'
import { PackageReviewsSection } from './PackageReviewsSection'

interface PackageDetailsContentProps {
  slug: string
  local?: string
}

function formatCurrency(currencyName?: string): string {
  const trimmed = currencyName?.trim()
  if (!trimmed) return '€'
  if (trimmed.toUpperCase() === 'EUR') return '€'
  return trimmed
}

export function PackageDetailsContent({
  slug,
  local = 'en',
}: PackageDetailsContentProps) {
  const router = useRouter()
  const activeLocale = normalizeLocale(local)
  const t = getTranslations(activeLocale)
  const {
    id: packageId,
    numericId,
    isResolving,
  } = useResolvePackageIdBySlug(slug, activeLocale)

  const {
    data,
    isLoading: isDetailLoading,
    isError,
  } = usePackage(
    {
      id: packageId,
      acceptLanguage: activeLocale,
    },
    { enabled: packageId > 0 }
  )
  const { data: faqsData } = usePackageFAQs(
    {
      PackageId: packageId,
      PageNumber: 1,
      PageSize: 50,
      acceptLanguage: activeLocale,
    },
    { enabled: packageId > 0 }
  )
  const { data: averageData } = usePackageReviewAverage(packageId, {
    enabled: packageId > 0,
  })
  const { data: programsData } = usePrograms(
    {
      PageNumber: 1,
      PageSize: 100,
      includeInactive: true,
      acceptLanguage: activeLocale,
    },
    { enabled: packageId > 0 }
  )

  const isLoading = isResolving || (packageId > 0 && isDetailLoading)

  const [openFaqId, setOpenFaqId] = useState<number | null>(null)
  const pkg = data?.data
  const faqs = faqsData?.data ?? []

  useEffect(() => {
    if (numericId !== null || !pkg?.name) return
    if (matchesSlug(pkg.name, slug)) return
    router.replace(`/${local}/packages/${toSlug(pkg.name)}`, {
      scroll: false,
    })
  }, [local, numericId, pkg?.name, router, slug])

  const enrichedPrograms = useMemo(
    () => enrichPackagePrograms(pkg?.programs, programsData?.data),
    [pkg?.programs, programsData?.data]
  )

  const highlights = useMemo(() => {
    const items = enrichedPrograms.flatMap((p) => p.highlights ?? [])
    return Array.from(new Set(items.filter((x) => x.trim().length > 0)))
  }, [enrichedPrograms])

  const includes = useMemo(() => {
    const items = enrichedPrograms.flatMap((p) => p.includes ?? [])
    return Array.from(new Set(items.filter((x) => x.trim().length > 0)))
  }, [enrichedPrograms])

  const excludes = useMemo(() => {
    const items = enrichedPrograms.flatMap((p) => p.excludes ?? [])
    return Array.from(new Set(items.filter((x) => x.trim().length > 0)))
  }, [enrichedPrograms])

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

  if (isError || !pkg) {
    return (
      <div className="min-h-screen w-full bg-[#F8F8EF]">
        <Navbar local={local} />
        <div className="mx-auto max-w-[1640px] px-5 py-20 text-center sm:px-8 lg:px-16 xl:px-[104px]">
          <h1 className="font-serif text-4xl text-[#1A3419]">
            {t.packageDetails.notFoundTitle}
          </h1>
          <p className="mt-3 text-sm text-[#1A3419]/70">
            {t.packageDetails.notFoundDescription}
          </p>
          <Link
            href={`/${local}`}
            className="mt-6 inline-flex h-11 items-center rounded-full bg-[#267D32] px-7 text-xs font-semibold text-white hover:bg-[#1A3419]"
          >
            {t.packageDetails.backToHome}
          </Link>
        </div>
      </div>
    )
  }

  const currency = formatCurrency(pkg.currencyName)
  const displayPrice =
    pkg.priceAfterDiscount > 0 ? pkg.priceAfterDiscount : pkg.price
  const separateTotal = enrichedPrograms.reduce(
    (sum, item) => sum + (item.price || 0),
    0
  )
  const savings = separateTotal > displayPrice ? separateTotal - displayPrice : 0
  const averageRate = averageData?.data?.averageRate ?? 0
  const totalReviews = averageData?.data?.totalReviews ?? 0

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <div className="mx-auto max-w-[1640px] px-5 pt-4 pb-20 sm:px-8 sm:pt-6 lg:px-16 lg:pb-24 xl:px-[104px]">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#1A3419]/65"
        >
          <Link href={`/${local}`} className="hover:text-[#267D32]">
            {t.packageDetails.breadcrumbHome}
          </Link>
          <FiChevronRight size={13} aria-hidden="true" />
          <Link href={`/${local}/packages`} className="hover:text-[#267D32]">
            {t.packageDetails.breadcrumbPackages}
          </Link>
          <FiChevronRight size={13} aria-hidden="true" />
          <span className="font-medium text-[#1A3419]">{pkg.name}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mt-4"
        >
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#267D32] uppercase">
            {t.packageDetails.eyebrow}
          </p>
          <h1 className="mt-2 font-serif text-[40px] leading-[1.08] font-normal text-[#1A3419] sm:text-[52px] lg:text-[60px]">
            {pkg.name}
          </h1>
          {pkg.description && (
            <p className="mt-3 max-w-[720px] text-[15px] leading-[1.6] text-[#1A3419]/75">
              {pkg.description}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#1A3419]">
            {totalReviews > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F2C5] px-3.5 py-1.5">
                <FiStar size={12} className="fill-current text-[#267D32]" />
                <span>
                  {averageRate.toFixed(1)} · {totalReviews}{' '}
                  {totalReviews === 1
                    ? t.packageDetails.reviewSingular
                    : t.packageDetails.reviewsPlural}
                </span>
              </span>
            )}
            <span className="inline-flex items-center rounded-full bg-[#E5F2C5] px-3.5 py-1.5">
              {enrichedPrograms.length}{' '}
              {enrichedPrograms.length === 1
                ? t.packageDetails.programSingular
                : t.packageDetails.programsPlural}{' '}
              {t.packageDetails.includedSuffix}
            </span>
          </div>
        </motion.div>

        <PackageGallery
          packageName={pkg.name}
          primaryImage={pkg.primaryImage}
          images={pkg.images}
          local={local}
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <section aria-labelledby="highlights-heading">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#267D32] uppercase">
                {t.packageDetails.highlightsEyebrow}
              </p>
              <h2
                id="highlights-heading"
                className="mt-1.5 font-serif text-[32px] font-normal text-[#1A3419] sm:text-[38px]"
              >
                {t.packageDetails.highlightsHeading}
              </h2>
              {highlights.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-[#1A3419]/8 bg-white px-4 py-3.5"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E5F2C5] text-[#267D32]">
                        <FiCheck size={12} />
                      </span>
                      <span className="text-sm text-[#1A3419]/85">{item}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-[#1A3419]/10 bg-white/75 p-5 text-sm text-[#1A3419]/65">
                  {t.packageDetails.emptyHighlights}
                </div>
              )}
            </section>

            <section
              aria-labelledby="included-programs-heading"
              className="mt-12"
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#267D32] uppercase">
                {t.packageDetails.yourPackageEyebrow}
              </p>
              <h2
                id="included-programs-heading"
                className="mt-1.5 font-serif text-[32px] font-normal text-[#1A3419] sm:text-[38px]"
              >
                {t.packageDetails.programsIncludedHeading}
              </h2>

              {enrichedPrograms.length > 0 ? (
                <>
                  <div className="mt-5 space-y-3.5">
                    {enrichedPrograms.map((program, index) => {
                      const imgSrc = resolveMediaUrl(
                        program.images?.[0]?.imageUrl
                      )
                      const programIconSrc = resolveProgramIconSrc(program.icon)
                      return (
                        <div
                          key={program.id}
                          className="flex flex-col gap-4 rounded-[20px] border border-[#1A3419]/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex items-center gap-4">
                            <div className="relative flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#E5F2C5]/40 text-[#1A3419]/45">
                              {imgSrc ? (
                                <Image
                                  src={imgSrc}
                                  alt={program.name || 'Package program'}
                                  fill
                                  unoptimized={/^https?:\/\//i.test(imgSrc)}
                                  sizes="96px"
                                  className="object-cover"
                                />
                              ) : (
                                <FiImage size={22} aria-hidden="true" />
                              )}
                            </div>
                            <div>
                              <p className="flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.16em] text-[#267D32] uppercase">
                                {programIconSrc && (
                                  <Image
                                    src={programIconSrc}
                                    alt=""
                                    width={14}
                                    height={14}
                                    unoptimized={/^https?:\/\//i.test(
                                      programIconSrc
                                    )}
                                    className="h-3.5 w-3.5 shrink-0 object-contain"
                                  />
                                )}
                                <span>
                                  {t.packageDetails.stepLabel} {index + 1}
                                </span>
                              </p>
                              <h3 className="mt-0.5 font-serif text-xl font-medium text-[#1A3419]">
                                {program.name}
                              </h3>
                              {program.description && (
                                <p className="mt-0.5 line-clamp-2 text-xs text-[#1A3419]/70">
                                  {program.description}
                                </p>
                              )}
                              {program.durationValueMinutes && (
                                <p className="mt-1 text-xs font-medium text-[#267D32]">
                                  {program.durationValueMinutes}{' '}
                                  {t.packageDetails.minUnit}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="shrink-0 text-left sm:text-right">
                            <p className="text-[10.5px] text-[#1A3419]/55">
                              {t.packageDetails.onItsOwn}
                            </p>
                            <p className="text-2xl font-bold text-[#1A3419]">
                              {currency}
                              {program.price}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {separateTotal > 0 && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#1A3419] px-5 py-3.5 text-sm text-white">
                      <span>
                        {t.packageDetails.bookedSeparately} {currency}
                        {separateTotal} · {t.packageDetails.inThisPackage}{' '}
                        {currency}
                        {displayPrice}
                      </span>
                      {savings > 0 && (
                        <span className="rounded-full bg-[#BDE64A] px-3.5 py-1 text-xs font-bold text-[#1A3419]">
                          {t.packageDetails.youSave} {currency}
                          {savings}
                        </span>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <div className="mt-5 rounded-2xl border border-[#1A3419]/10 bg-white/75 p-5 text-sm text-[#1A3419]/65">
                  {t.packageDetails.emptyPrograms}
                </div>
              )}
            </section>

            <section aria-labelledby="about-package-heading" className="mt-12">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#267D32] uppercase">
                {t.packageDetails.thePackageEyebrow}
              </p>
              <h2
                id="about-package-heading"
                className="mt-1.5 font-serif text-[32px] font-normal text-[#1A3419] sm:text-[38px]"
              >
                {t.packageDetails.aboutHeading}
              </h2>
              {pkg.description?.trim() ? (
                <p className="mt-3 text-[15px] leading-[1.7] text-[#1A3419]/80">
                  {pkg.description}
                </p>
              ) : (
                <p className="mt-3 text-sm text-[#1A3419]/65">
                  {t.packageDetails.emptyDescription}
                </p>
              )}
            </section>

            <section
              aria-labelledby="included-heading"
              className="mt-12 rounded-[22px] border border-[#1A3419]/10 bg-white p-6"
            >
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#267D32] uppercase">
                {t.packageDetails.inThePriceEyebrow}
              </p>
              <h2
                id="included-heading"
                className="mt-1.5 font-serif text-[30px] font-normal text-[#1A3419]"
              >
                {t.packageDetails.whatsIncludedHeading}
              </h2>

              {includes.length > 0 || excludes.length > 0 ? (
                <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {includes.length > 0 && (
                    <ul className="space-y-2.5 text-sm text-[#1A3419]/85">
                      {includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <FiCheck
                            size={15}
                            className="mt-0.5 shrink-0 text-[#267D32]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {excludes.length > 0 && (
                    <div className="rounded-xl bg-[#F8F8EF] p-4">
                      <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#1A3419]/55 uppercase">
                        {t.packageDetails.notIncluded}
                      </p>
                      <ul className="mt-3 space-y-2 text-xs text-[#1A3419]/75">
                        {excludes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <FiX
                              size={14}
                              className="mt-0.5 shrink-0 text-[#1A3419]/45"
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
                  {t.packageDetails.emptyIncluded}
                </p>
              )}
            </section>

            <section aria-labelledby="package-faqs-heading" className="mt-12">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#267D32] uppercase">
                {t.packageDetails.faqEyebrow}
              </p>
              <h2
                id="package-faqs-heading"
                className="mt-1.5 font-serif text-[32px] font-normal text-[#1A3419] sm:text-[38px]"
              >
                {t.packageDetails.faqHeading}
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
                          onClick={() =>
                            setOpenFaqId(isOpen ? null : faq.id)
                          }
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 text-left"
                        >
                          <span className="font-serif text-xl font-medium text-[#1A3419]">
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
                  {t.packageDetails.emptyFaqs}
                </div>
              )}
            </section>

            <PackageReviewsSection packageId={packageId} local={local} />
          </div>

          <div className="lg:col-span-4 lg:self-stretch">
            <PackageBookingSidebar
              entityId={pkg.id}
              entityKind="package"
              packageName={pkg.name}
              imageUrl={pkg.primaryImage || pkg.images?.[0]?.imageUrl}
              currency={currency}
              price={pkg.price}
              priceAfterDiscount={pkg.priceAfterDiscount}
              local={local}
            />

          </div>

        </div>
      </div>
    </div>
  )
}
