'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { useWebsiteSettings } from '@/features/settings'

interface AboutContentProps {
  local?: string
}

const PROMISE_CARDS = [
  {
    icon: '/about/icon-circle.svg',
    title: 'Real rituals',
    description:
      'Turkish and Moroccan hammam the way they are done at home, with proper steam, kessa gloves and copper bowls.',
  },
  {
    icon: '/about/icon-circle (1).svg',
    title: 'Hospital-grade hygiene',
    description:
      'Single-use files and towels, autoclaved metal tools, marble sanitised between every guest.',
  },
  {
    icon: '/about/icon-circle (2).svg',
    title: 'Your language',
    description:
      'Book and chat in any of 12 languages on the site and WhatsApp. In person the team speaks English and Arabic.',
  },
  {
    icon: '/about/icon-circle (3).svg',
    title: 'Honest pricing',
    description:
      'The price online is the price you pay on arrival. No booking fee, no surprises, tips never required.',
  },
] as const

const TRUST_ITEMS = [
  { icon: '/about/trust-icon.svg', label: 'Free cancellation 24h' },
  { icon: '/about/trust-icon (1).svg', label: 'Free hotel pickup' },
  { icon: '/about/trust-icon (2).svg', label: 'No upfront payment' },
  { icon: '/about/trust-icon (3).svg', label: 'Secure booking' },
  { icon: '/about/trust-icon (4).svg', label: '4.9/5 from 500+ guests' },
] as const

export function AboutContent({ local = 'en' }: AboutContentProps) {
  const { getSetting } = useWebsiteSettings()

  const eyebrow = getSetting('about_eyebrow', 'OUR STORY')
  const subtitle = getSetting(
    'about_subtitle',
    'Real rituals, real hygiene, real people. A calm place in the middle of a busy holiday.'
  )
  const storyParagraph1 = getSetting(
    'about_story_p1',
    'Wellness-Hurghada was built by therapists and beauticians who trained in Istanbul, Marrakech and Cairo and wanted one thing: a place in Hurghada where the hammam is real, the tools are sterile, and nobody is rushed. Spa and beauty salon under one roof, so a couple or a family can each get what they came for in a single visit.'
  )
  const storyParagraph2 = getSetting(
    'about_story_p2',
    'We are a few minutes from Mubarak 2 in central Hurghada, but you never need the address. A driver collects you from your hotel, brings you to us, and takes you back. You reserve without a card and pay when you arrive, because you should only pay for something you loved.'
  )
  const teamText = getSetting(
    'about_team_text',
    'Twelve therapists and beauticians, a driver who is always early, and a front desk that answers WhatsApp within minutes from 10:00 to 22:00.'
  )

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
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#267D32] uppercase sm:text-[11.5px]">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-[44px] leading-[1.06] font-normal text-[#1A3419] sm:text-[56px] lg:text-[64px]">
              About Wellness-
              <span className="block">Hurghada</span>
            </h1>
            <p className="mt-5 max-w-[380px] text-[14.5px] leading-[1.65] text-[#1A3419]/80 sm:text-[15.5px]">
              {subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-12 gap-3.5 sm:gap-4 lg:col-span-7">
            <div className="relative col-span-7 h-[280px] overflow-hidden rounded-[22px] bg-[#E5F2C5]/30 shadow-[0_14px_34px_rgba(26,52,25,0.1)] sm:h-[380px] lg:h-[430px]">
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
          <div className="space-y-5 text-[14.5px] leading-[1.75] text-[#1A3419]/80 sm:text-[15.5px] lg:col-span-7">
            <p>{storyParagraph1}</p>
            <p>{storyParagraph2}</p>
          </div>

          <div className="flex flex-col items-center text-center lg:col-span-5">
            <h2 className="font-serif text-[32px] leading-[1.2] font-normal text-[#1A3419] sm:text-[38px] lg:text-[42px]">
              A calm place in the
              <span className="block">
                middle of a busy{' '}
                <span className="text-[#267D32] italic">holiday</span>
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
              What we promise every{' '}
              <span className="text-[#267D32] italic">guest</span>
            </h2>

            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#267D32]/35" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#267D32]" />
              <span className="h-px w-10 bg-[#267D32]/35" />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
            {PROMISE_CARDS.map((card) => (
              <article
                key={card.title}
                className="rounded-[22px] bg-[#F8F8EF] px-6 py-7 shadow-[0_10px_28px_rgba(26,52,25,0.06)]"
              >
                <Image
                  src={card.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12"
                />
                <h3 className="mt-5 font-serif text-[25px] leading-[1.2] font-normal text-[#1A3419]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#1A3419]/75">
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
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#BDE64A] uppercase">
                THE TEAM
              </p>
              <p className="mt-3 font-serif text-[24px] leading-[1.35] font-normal text-white sm:text-[28px] lg:text-[31px]">
                {teamText}
              </p>
            </div>

            <Link
              href={`/${local}/programs`}
              className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2.5 self-start rounded-full bg-[#BDE64A] px-7 text-[13.5px] font-semibold text-[#1A3419] transition-colors hover:bg-[#E5F2C5] lg:self-center"
            >
              <span>Book your first visit</span>
              <FiArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="w-full border-t border-[#1A3419]/8 bg-[#F6F3EC] py-5">
        <div className="mx-auto flex max-w-[1640px] flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 sm:px-8 lg:justify-between lg:px-16 xl:px-[104px]">
          {TRUST_ITEMS.map((item) => (
            <div key={item.label} className="flex items-center gap-2.5">
              <Image
                src={item.icon}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 shrink-0"
              />
              <span className="text-[13px] font-medium text-[#1A3419]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
