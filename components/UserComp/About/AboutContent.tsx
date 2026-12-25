'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { useWebsiteSettings } from '@/features/settings'
import { getTranslations } from '@/shared/i18n'

interface AboutContentProps {
  local?: string
}

const PROMISE_ICONS = [
  '/about/icon-circle.svg',
  '/about/icon-circle (1).svg',
  '/about/icon-circle (2).svg',
  '/about/icon-circle (3).svg',
] as const

const TRUST_ICONS = [
  '/about/trust-icon.svg',
  '/about/trust-icon (1).svg',
  '/about/trust-icon (2).svg',
  '/about/trust-icon (3).svg',
  '/about/trust-icon (4).svg',
] as const

export function AboutContent({ local = 'en' }: AboutContentProps) {
  const t = getTranslations(local)
  const { getVisibleSetting } = useWebsiteSettings()

  const eyebrow = getVisibleSetting('about_eyebrow', t.aboutPage.eyebrow)
  const subtitle = getVisibleSetting('about_subtitle', t.aboutPage.subtitle)
  const storyParagraph1 = getVisibleSetting('about_story_p1', t.aboutPage.storyP1)
  const storyParagraph2 = getVisibleSetting('about_story_p2', t.aboutPage.storyP2)
  const teamText = getVisibleSetting('about_team_text', t.aboutPage.teamText)

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <section className="mx-auto max-w-[1640px] px-5 pt-4 pb-16 sm:px-8 sm:pt-6 sm:pb-20 lg:px-16 lg:pb-24 xl:px-[104px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            {eyebrow && (
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#267D32] uppercase sm:text-[13px]">
                {eyebrow}
              </p>
            )}
            <h1 className="mt-3 font-serif text-[44px] leading-[1.06] font-medium text-[#1A3419] sm:text-[56px] lg:text-[76px]">
              {t.aboutPage.headingLine1}
              <span className="block">{t.aboutPage.headingLine2}</span>
            </h1>
            {subtitle && (
              <p className="mt-5 max-w-[380px] text-[14.5px] leading-[1.65] text-[#1A3419] sm:text-[18px]">
                {subtitle}
              </p>
            )}
          </motion.div>

          <div className="grid grid-cols-12 gap-3.5 sm:gap-4 lg:col-span-7">
            <div className="relative col-span-7 h-[280px] overflow-hidden rounded-[18px] bg-[#E5F2C5]/30 sm:h-[380px] lg:h-[520px]">
              <Image
                src="/about/b8239fdd541c36cb17d6beb0282acecf616676c4.png"
                alt="Guests relaxing in the vaulted spa lounge"
                fill
                preload
                sizes="(max-width: 1024px) 58vw, 35vw"
                className="object-cover object-center"
              />
            </div>

            <div className="col-span-5 grid grid-rows-2 gap-3.5 sm:gap-4">
              <div className="relative overflow-hidden rounded-[22px] bg-[#E5F2C5]/30 shadow-[0_14px_34px_rgba(26,52,25,0.1)]">
                <Image
                  src="/about/deb32d2dd3ac7c488c00f93579c07d4d574246e7.png"
                  alt="Basalt stones, plumeria flower, and warm candle"
                  fill
                  preload
                  sizes="(max-width: 1024px) 42vw, 24vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative overflow-hidden rounded-[22px] bg-[#E5F2C5]/30 shadow-[0_14px_34px_rgba(26,52,25,0.1)]">
                <Image
                  src="/about/10c3578ebeddb7b2caf6f9e62dee057afef5b965.png"
                  alt="Rolled spa towels and brass lantern"
                  fill
                  preload
                  sizes="(max-width: 1024px) 42vw, 24vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {(storyParagraph1 || storyParagraph2) && (
            <div className="space-y-5 text-[14.5px] leading-[1.75] text-[#1A3419] sm:text-[17px] lg:col-span-7">
              {storyParagraph1 && <p>{storyParagraph1}</p>}
              {storyParagraph2 && <p>{storyParagraph2}</p>}
            </div>
          )}

          <div className="flex flex-col items-center text-center lg:col-span-5">
            <h2 className="font-serif text-[32px] leading-[1.2] font-medium text-[#1A3419] sm:text-[38px] lg:text-[42px]">
              {t.aboutPage.quoteBefore}{' '}
              <span className="text-[#267D32] italic">
                {t.aboutPage.quoteAccent}
              </span>
            </h2>

            <div className="mt-5 flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#267D32]/30 sm:w-14" />
              <Image
                src="/about/Our treatments badge.svg"
                alt=""
                width={218}
                height={32}
                className="h-8 w-auto"
              />
              <span className="h-px w-10 bg-[#267D32]/30 sm:w-14" />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="promise-heading"
        className="w-full bg-[#E5F2C5] py-16 sm:py-20 lg:py-[72px]"
      >
        <div className="mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-16 xl:px-[104px]">
          <div className="flex flex-col items-center text-center">
            <h2
              id="promise-heading"
              className="font-serif text-[36px] leading-[1.12] font-normal text-[#1A3419] sm:text-[44px] lg:text-[50px]"
            >
              {t.aboutPage.promiseBefore}{' '}
              <span className="text-[#267D32] italic">
                {t.aboutPage.promiseAccent}
              </span>
            </h2>

            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#BDE64A]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#267D32]" />
              <span className="h-px w-10 bg-[#BDE64A]" />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
            {t.aboutPage.promises.map((card, index) => (
              <article
                key={card.title}
                className="rounded-[22px] bg-[#F8F8EF] px-6 py-7 shadow-[0_10px_28px_rgba(26,52,25,0.06)]"
              >
                <Image
                  src={PROMISE_ICONS[index] ?? PROMISE_ICONS[0]}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12"
                />
                <h3 className="mt-5 font-serif text-[25px] leading-[1.2] font-semibold text-[#1A3419]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#1A3419]">
                  {card.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#F8F8EF] py-14 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-16 xl:px-[104px]">
          <div className="flex flex-col justify-between gap-7 rounded-[24px] bg-gradient-to-r from-[#1A3419] to-[#267D32] px-7 py-9 text-white shadow-[0_16px_38px_rgba(26,52,25,0.18)] sm:px-12 sm:py-11 lg:flex-row lg:items-center">
            <div className="max-w-[660px]">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#BDE64A] uppercase">
                {t.aboutPage.teamLabel}
              </p>
              {teamText && (
                <p className="mt-3 font-serif text-[24px] leading-[1.35] font-semibold text-white sm:text-[28px] lg:text-[31px]">
                  {teamText}
                </p>
              )}
            </div>

            <Link
              href={`/${local}/programs`}
              className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2.5 self-start rounded-full bg-[#BDE64A] px-7 text-[13.5px] font-bold text-[#1A3419] transition-colors hover:bg-[#E5F2C5] lg:self-center"
            >
              <span>{t.aboutPage.bookFirstVisit}</span>
              <FiArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="w-full bg-[#EEEEEE] py-8">
        <div className="mx-auto flex max-w-[1640px] flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 sm:px-8 lg:justify-between lg:px-16 xl:px-[104px]">
          {t.aboutPage.trustItems.map((label, index) => (
            <div key={label} className="flex items-center gap-2.5">
              <Image
                src={TRUST_ICONS[index] ?? TRUST_ICONS[0]}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 shrink-0"
              />
              <span className="text-[13px] font-semibold text-[#1A3419]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
