'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { FiMinus, FiPlus } from 'react-icons/fi'
import type { WebsiteFAQ } from '@/features/faqs'

interface FAQAccordionListProps {
  faqs: ReadonlyArray<WebsiteFAQ>
  isLoading: boolean
  emptyMessage: string
  skeletonCount?: number
}

export function FAQAccordionList({
  faqs,
  isLoading,
  emptyMessage,
  skeletonCount = 5,
}: FAQAccordionListProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const openId = selectedId ?? faqs[0]?.id ?? null

  const toggleItem = (id: number) => {
    setSelectedId((prev) => {
      const current = prev ?? faqs[0]?.id ?? null
      return current === id ? -1 : id
    })
  }

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3.5">
        {Array.from({ length: skeletonCount }, (_, index) => (
          <div
            key={index}
            className="h-[64px] animate-pulse rounded-[14px] border border-[#1A3419]/10 bg-white/60"
          />
        ))}
      </div>
    )
  }

  if (faqs.length === 0) {
    return (
      <div className="rounded-[14px] border border-[#1A3419]/15 bg-white/55 px-6 py-10 text-center">
        <p className="text-[15px] text-[#1A3419]/75">{emptyMessage}</p>
      </div>
    )
  }

  return (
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
  )
}
