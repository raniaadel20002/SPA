'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FiArrowRight, FiMinus, FiPlus } from 'react-icons/fi'
import { useWebsiteFAQs } from '@/features/faqs'
import { getTranslations } from '@/shared/i18n'

interface FAQSectionProps {
  local?: string
}

export function FAQSection({ local = 'en' }: FAQSectionProps) {
  const t = getTranslations(local)
  const { data, isLoading } = useWebsiteFAQs({
    PageNumber: 1,
    PageSize: 5,
    acceptLanguage: local,
  })

  const faqs = data?.data ?? []
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const openId = selectedId ?? faqs[0]?.id ?? null

  const toggleItem = (id: number) => {
    setSelectedId((prev) => {
      const current = prev ?? faqs[0]?.id ?? null
      return current === id ? -1 : id
    })
  }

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
              href={`/${local}/contact`}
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
            {isLoading ? (
              <div className="flex flex-col gap-3.5">
                {[0, 1, 2, 3, 4].map((skeleton) => (
                  <div
                    key={skeleton}
                    className="h-[64px] animate-pulse rounded-[14px] border border-[#1A3419]/10 bg-white/60"
                  />
                ))}
              </div>
            ) : faqs.length > 0 ? (
              <div className="flex flex-col gap-3.5">
                {faqs.map((faq) => {
                  const isOpen = openId === faq.id

                  return (
                    <div
                      key={faq.id}
                      className={`overflow-hidden rounded-[14px] border transition-colors ${
                        isOpen
                          ? 'border-[#1A3419]/60 bg-[#FAFBF7]'
                          : 'border-[#1A3419]/25 bg-white/55 hover:border-[#1A3419]/45'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleItem(faq.id)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left"
                      >
                        <span className="text-[15px] font-medium text-[#1A3419] sm:text-[16px]">
                          {faq.text}
                        </span>
                        <span className="shrink-0 text-[#1A3419]">
                          {isOpen ? (
                            <FiMinus size={18} strokeWidth={1.8} />
                          ) : (
                            <FiPlus size={18} strokeWidth={1.8} />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <p className="px-6 pb-5 text-[14px] leading-[1.6] text-[#1A3419]/75 sm:text-[14.5px]">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="rounded-[14px] border border-[#1A3419]/15 bg-white/55 px-6 py-10 text-center">
                <p className="text-[15px] text-[#1A3419]/75">
                  {t.faqSection.empty}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
