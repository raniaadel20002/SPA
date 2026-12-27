'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { FAQAccordionList } from '@/components/UserComp/FAQs/FAQAccordionList'
import { useWebsiteFAQs } from '@/features/faqs'
import { getTranslations, normalizeLocale } from '@/shared/i18n'

interface FAQSectionProps {
  local?: string
}

const MAX_HOME_FAQS = 5

export function FAQSection({ local = 'en' }: FAQSectionProps) {
  const locale = normalizeLocale(local)
  const t = getTranslations(locale)
  const { data, isLoading } = useWebsiteFAQs({
    PageNumber: 1,
    PageSize: MAX_HOME_FAQS,
    acceptLanguage: locale,
  })

  const faqs = (data?.data ?? []).slice(0, MAX_HOME_FAQS)

  return (
    <section
      aria-labelledby="faq-heading"
      className="relative w-full overflow-hidden bg-[#F8F8EF] py-14 sm:py-16 lg:py-[60px]"
    >
      <div className="mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-16 xl:px-[104px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-start lg:w-[390px] lg:shrink-0"
          >
            <div className="flex items-center gap-4">
              <span className="h-px w-8 bg-[#BDE64A]" />
              <span className="text-[11px] font-bold tracking-[0.28em] text-[#1A3419] uppercase">
                {t.faqSection.badge}
              </span>
              <span className="h-px w-8 bg-[#BDE64A]" />
            </div>

            <h2
              id="faq-heading"
              className="mt-5 font-serif text-[38px] leading-[1.06] font-normal text-[#1A3419] sm:text-[48px] lg:text-[54px]"
            >
              {t.faqSection.headingLine1}
              <span className="block">{t.faqSection.headingLine2}</span>
            </h2>

            <p className="mt-4 max-w-[360px] text-[14.5px] leading-[1.6] text-[#1A3419]/80 sm:text-[15.5px]">
              {t.faqSection.subtitle}
            </p>

            <Link
              href={`/${locale}/faqs`}
              className="mt-6 inline-flex h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#1A3419] px-7 text-[14px] font-bold text-white transition-colors hover:bg-[#267D32]"
            >
              <span>{t.faqSection.cta}</span>
              <FiArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </motion.div>

          <div aria-hidden="true" className="hidden shrink-0 lg:block">
            <Image
              src="/home/faq-divider.svg"
              alt=""
              width={1}
              height={400}
              className="h-[400px] w-px"
            />
          </div>

          <div className="flex-1">
            <FAQAccordionList
              faqs={faqs}
              isLoading={isLoading}
              emptyMessage={t.faqSection.empty}
              skeletonCount={MAX_HOME_FAQS}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
