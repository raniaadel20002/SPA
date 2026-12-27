'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useMemo } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { usePrograms } from '@/features/programs'
import { getTranslations } from '@/shared/i18n'
import { sortByDisplayOrder } from '@/shared/utils/displayOrder'
import {
  MOTION_VIEWPORT,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/shared/utils/motion'
import { ProgramCard } from './ProgramCard'

interface ProgramsSectionProps {
  local?: string
}

export function ProgramsSection({ local = 'en' }: ProgramsSectionProps) {
  const t = getTranslations(local)
  const { data, isLoading } = usePrograms({
    PageNumber: 1,
    PageSize: 6,
    includeInactive: false,
    acceptLanguage: local,
  })

  const programs = useMemo(
    () => sortByDisplayOrder(data?.data ?? []),
    [data?.data]
  )

  return (
    <section
      aria-labelledby="programs-heading"
      className="relative w-full overflow-hidden bg-[#1A3419] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1640px] px-5 sm:px-8 lg:px-16 xl:px-[104px]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto flex max-w-[680px] flex-col items-center text-center"
        >
          <p className="text-[11.5px] font-bold tracking-[0.24em] text-[#BDE64A] uppercase sm:text-[12.5px]">
            {t.programsSection.eyebrow}
          </p>

          <h2
            id="programs-heading"
            className="mt-2.5 font-serif text-[38px] leading-[1.08] font-normal text-white sm:text-[50px] lg:text-[56px]"
          >
            {t.programsSection.headingBefore}{' '}
            <span className="text-[#BDE64A] italic">
              {t.programsSection.headingAccent}
            </span>
          </h2>

          <div className="mt-3.5 flex items-center justify-center gap-3.5">
            <span className="h-px w-14 bg-[#BDE64A] sm:w-20" />
            <Image
              src="/home/programs/fav-divider-lotus.svg"
              alt=""
              width={22}
              height={22}
              className="h-[22px] w-[22px] shrink-0"
            />
            <span className="h-px w-14 bg-[#BDE64A] sm:w-20" />
          </div>

          <p className="mt-3.5 max-w-[560px] text-[14.5px] leading-[1.6] text-white/85 sm:text-[15.5px]">
            {t.programsSection.subtitle}
          </p>
        </motion.div>

        <div className="mt-8 flex justify-end sm:mr-10 sm:mt-6">
          <Link
            href={`/${local}/programs`}
            className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-white transition-colors hover:text-[#BDE64A]"
          >
            <span>{t.programsSection.viewAll}</span>
            <FiArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>

        {isLoading ? (
          <div className="mt-5 grid grid-cols-1 gap-x-3 gap-y-[26px] md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((skeleton) => (
              <div
                key={skeleton}
                className="h-[520px] animate-pulse rounded-[20px] bg-white/10"
              />
            ))}
          </div>
        ) : programs.length > 0 ? (
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={MOTION_VIEWPORT}
            className="mt-5 grid grid-cols-1 gap-x-0 gap-y-[26px] md:grid-cols-2 lg:grid-cols-3"
          >
            {programs.map((program, index) => (
              <motion.div key={program.id} variants={staggerItemVariants}>
                <ProgramCard
                  program={program}
                  local={local}
                  fallbackImageIndex={index}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="mt-6 rounded-3xl border border-white/15 bg-white/5 px-6 py-12 text-center">
            <p className="text-[15px] text-white/80">
              {t.programsSection.empty}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
