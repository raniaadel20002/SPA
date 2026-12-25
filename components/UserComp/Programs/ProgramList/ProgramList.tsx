'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { ProgramCard } from '@/components/UserComp/Home/Programs/ProgramCard'
import { useCategories } from '@/features/categories'
import { usePrograms } from '@/features/programs'

interface ProgramListProps {
  local?: string
}

const INFO_HIGHLIGHTS = [
  'Free hotel pickup in Hurghada',
  'Free cancellation 24h',
  'Pay when you arrive',
] as const

export function ProgramList({ local = 'en' }: ProgramListProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  )

  const { data: categoriesData } = useCategories({
    pageNumber: 1,
    pageSize: 50,
    acceptLanguage: local,
  })

  const { data: programsData, isLoading } = usePrograms({
    CategoryId: selectedCategoryId ?? undefined,
    includeInactive: false,
    acceptLanguage: local,
  })

  const categories = categoriesData?.data ?? []
  const programs = programsData?.data ?? []

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <section
        aria-labelledby="programs-page-heading"
        className="mx-auto max-w-[1640px] px-5 pt-4 pb-16 sm:px-8 sm:pt-6 sm:pb-20 lg:px-16 lg:pb-24 xl:px-[104px]"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.2em] text-[#267D32] uppercase"
          >
            <Link href={`/${local}`} className="hover:underline">
              HOME
            </Link>
            <span aria-hidden="true">·</span>
            <span>PROGRAMS</span>
          </nav>

          <h1
            id="programs-page-heading"
            className="mt-3 font-serif text-[40px] leading-[1.08] font-normal text-[#1A3419] sm:text-[50px] lg:text-[56px]"
          >
            Spa Programs in{' '}
            <span className="text-[#267D32] italic">Hurghada</span>
          </h1>

          <p className="mt-2.5 max-w-[540px] text-[14.5px] leading-[1.6] text-[#1A3419]/75 sm:text-[15.5px]">
            Massage, hammam and body rituals. Pick the one that fits your day.
          </p>

          <div
            role="tablist"
            aria-label="Filter programs by category"
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategoryId === null}
              onClick={() => setSelectedCategoryId(null)}
              className={`inline-flex h-9 items-center rounded-full px-5 text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                selectedCategoryId === null
                  ? 'bg-[#267D32] text-white'
                  : 'border border-[#1A3419]/25 bg-white/60 text-[#1A3419] hover:border-[#267D32] hover:bg-white'
              }`}
            >
              ALL
            </button>

            {categories.map((category) => {
              const isActive = selectedCategoryId === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={`inline-flex h-9 items-center rounded-full px-5 text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                    isActive
                      ? 'bg-[#267D32] text-white'
                      : 'border border-[#1A3419]/25 bg-white/60 text-[#1A3419] hover:border-[#267D32] hover:bg-white'
                  }`}
                >
                  {category.name}
                </button>
              )
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-[#1A3419]/70">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#BDE64A]"
              />
              <span>
                {programs.length}{' '}
                {programs.length === 1 ? 'Program' : 'Programs'}
              </span>
            </span>
            {INFO_HIGHLIGHTS.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#BDE64A]"
                />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {isLoading ? (
          <div className="mt-8 grid grid-cols-1 gap-x-3 gap-y-[26px] md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((skeleton) => (
              <div
                key={skeleton}
                className="h-[520px] animate-pulse rounded-[20px] bg-[#E5F2C5]/40"
              />
            ))}
          </div>
        ) : programs.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-x-3 gap-y-[26px] md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program, index) => (
              <ProgramCard
                key={program.id}
                program={program}
                local={local}
                fallbackImageIndex={index}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-[#1A3419]/10 bg-[#F6F3EC] px-6 py-12 text-center">
            <p className="text-[15px] text-[#1A3419]/75">
              No spa programs are currently available.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
