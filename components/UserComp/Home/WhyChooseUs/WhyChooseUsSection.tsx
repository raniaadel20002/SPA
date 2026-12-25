'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiHeart } from 'react-icons/fi'
import { useWebsiteSettings } from '@/features/settings'
import { getTranslations } from '@/shared/i18n'

interface WhyChooseUsSectionProps {
  local?: string
}

const WHY_ICONS = [
  '/home/why/why-icon.svg',
  '/home/why/why-icon (1).svg',
  '/home/why/why-icon (2).svg',
  '/home/why/why-icon (3).svg',
  '/home/why/why-icon (4).svg',
] as const

export function WhyChooseUsSection({ local = 'en' }: WhyChooseUsSectionProps) {
  const t = getTranslations(local)
  const { getVisibleSetting } = useWebsiteSettings()

  const badgeText = getVisibleSetting('why_badge', t.whyChooseUs.badge)
  const subtitle = getVisibleSetting('why_subtitle', t.whyChooseUs.subtitle)

  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="relative w-full overflow-hidden bg-[#F8F8EF] py-14 sm:py-16 lg:py-[54px]"
    >
      <div className="mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-16 xl:px-[104px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto flex max-w-[980px] flex-col items-center text-center"
        >
          {badgeText && (
            <div className="inline-flex h-[40px] items-center gap-2 rounded-full bg-[#E5F2C5] px-5 text-[11.5px] font-bold tracking-[0.14em] text-[#1A3419] uppercase">
              <FiHeart
                size={14}
                strokeWidth={1.8}
                className="text-[#267D32]"
                aria-hidden="true"
              />
              <span>{badgeText}</span>
            </div>
          )}

          <h2
            id="why-choose-us-heading"
            className="mt-5 font-serif text-[36px] leading-[1.1] font-bold text-[#1A3419] sm:text-[48px] lg:text-[62px]"
          >
            {t.whyChooseUs.headingBefore}{' '}
            <span className="text-[#267D32] italic">
              {t.whyChooseUs.headingAccent}
            </span>
          </h2>

          <div className="mt-4 flex items-center justify-center gap-3.5">
            <span className="h-px w-14 bg-[#267D32] sm:w-20" />
            <Image
              src="/home/hero/Lotus icon.svg"
              alt=""
              width={20}
              height={20}
              className="h-5 w-5 shrink-0"
            />
            <span className="h-px w-14 bg-[#267D32] sm:w-20" />
          </div>

          {subtitle && (
            <p className="mt-3.5 text-[14.5px] leading-[1.6] text-[#1A3419] sm:text-[16px]">
              {subtitle}
            </p>
          )}
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-11 lg:grid-cols-5 lg:gap-5">
          {t.whyChooseUs.reasons.map((reason, index) => (
            <motion.article
              key={reason.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: 'easeOut',
              }}
              className="flex flex-col items-center rounded-[24px] border border-[#1A3419]/6 bg-white px-5 pt-7 pb-7 text-center shadow-[0_12px_32px_rgba(26,52,25,0.06)] transition-transform duration-300 hover:-translate-y-1"
            >
              <Image
                src={WHY_ICONS[index] ?? WHY_ICONS[0]}
                alt=""
                width={68}
                height={68}
                className="h-[68px] w-[68px] shrink-0"
              />

              <h3 className="mt-5 font-serif text-[23px] leading-[1.18] font-bold text-[#1A3419]">
                {reason.title}
              </h3>

              <p className="mt-3 text-[13px] leading-[1.58] text-[#1A3419]">
                {reason.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
