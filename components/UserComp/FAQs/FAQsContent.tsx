'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { FiArrowRight, FiChevronRight, FiSearch } from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { useWebsiteFAQs } from '@/features/faqs'
import { getTranslations, normalizeLocale } from '@/shared/i18n'
import { FAQAccordionList } from './FAQAccordionList'

interface FAQsContentProps {
  local?: string
}

export function FAQsContent({ local = 'en' }: FAQsContentProps) {
  const locale = normalizeLocale(local)
  const t = getTranslations(locale)
  const [searchQuery, setSearchQuery] = useState('')

  const { data, isLoading } = useWebsiteFAQs({
    PageNumber: 1,
    PageSize: 100,
    acceptLanguage: locale,
  })

  const allFaqs = useMemo(() => data?.data ?? [], [data?.data])

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return allFaqs
    return allFaqs.filter(
      (faq) =>
        faq.text.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
    )
  }, [allFaqs, searchQuery])

  const emptyMessage =
    allFaqs.length > 0 && searchQuery.trim().length > 0
      ? t.faqsPage.noMatches
      : t.faqsPage.empty

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={locale} />

      <section
        aria-labelledby="faqs-page-heading"
        className="mx-auto max-w-[1640px] px-5 pt-4 pb-16 sm:px-8 sm:pt-6 sm:pb-20 lg:px-16 lg:pb-24 xl:px-[104px]"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mx-auto flex max-w-[720px] flex-col items-center text-center"
        >
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-1.5 text-[12.5px] text-[#1A3419]/65"
          >
            <Link href={`/${locale}`} className="font-semibold hover:text-[#267D32]">
              {t.faqsPage.breadcrumbHome}
            </Link>
            <FiChevronRight size={13} aria-hidden="true" />
            <span className="font-bold text-[#1A3419]">
              {t.faqsPage.breadcrumbFaqs}
            </span>
          </nav>

          <div className="mt-5 flex items-center gap-4">
            <span className="h-px w-8 bg-[#BDE64A]" />
            <span className="text-[11px] font-bold tracking-[0.28em] text-[#1A3419] uppercase">
              {t.faqsPage.eyebrow}
            </span>
            <span className="h-px w-8 bg-[#BDE64A]" />
          </div>

          <h1
            id="faqs-page-heading"
            className="mt-3 font-serif text-[42px] leading-[1.06] font-medium text-[#1A3419] sm:text-[54px] lg:text-[72px]"
          >
            {t.faqsPage.headingBefore}{' '}
            <span className="text-[#267D32] italic">
              {t.faqsPage.headingAccent}
            </span>
          </h1>

          <p className="mt-3 max-w-[580px] text-[14.5px] leading-[1.6] text-[#1A3419]/80 sm:text-[17px]">
            {t.faqsPage.subtitle}
          </p>
        </motion.div>

        <div className="mx-auto mt-8 max-w-[860px]">
          <div className="relative">
            <FiSearch
              size={17}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-[#1A3419]/75"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.faqsPage.searchPlaceholder}
              aria-label={t.faqsPage.searchAria}
              className="h-12 w-full rounded-full border border-[#D9D0BB] bg-[#F6F3EC] pr-5 pl-12 text-[14px] text-[#1A3419] placeholder:text-[#888888] focus:border-[#267D32] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-6">
            <FAQAccordionList
              faqs={filteredFaqs}
              isLoading={isLoading}
              emptyMessage={emptyMessage}
              skeletonCount={6}
            />
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[22px] bg-[#1A3419] px-7 py-7 text-white sm:flex-row sm:items-center sm:px-9">
            <div className="max-w-[500px]">
              <h2 className="font-serif text-[26px] leading-tight font-medium text-white sm:text-[30px]">
                {t.faqsPage.contactHeading}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                {t.faqsPage.contactBody}
              </p>
            </div>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#BDE64A] px-6 text-[13.5px] font-bold text-[#1A3419] transition-colors hover:bg-[#E5F2C5]"
            >
              <span>{t.faqsPage.contactCta}</span>
              <FiArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
