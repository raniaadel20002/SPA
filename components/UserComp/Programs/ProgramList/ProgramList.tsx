'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { ProgramCard } from '@/components/UserComp/Home/Programs/ProgramCard'
import { useCategories } from '@/features/categories'
import { usePrograms } from '@/features/programs'
import { getTranslations } from '@/shared/i18n'
import { sortByDisplayOrder } from '@/shared/utils/displayOrder'
import {
  MOTION_VIEWPORT,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/shared/utils/motion'

interface ProgramListProps {
  local?: string
}

export function ProgramList({ local = 'en' }: ProgramListProps) {
  const t = getTranslations(local)
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  )

  const { data: categoriesData } = useCategories({
    pageNumber: 1,
    pageSize: 50,
    acceptLanguage: local,
  })

  const { data: programsData, isLoading } = usePrograms({
    PageNumber: 1,
    PageSize: 100,
    CategoryId: selectedCategoryId ?? undefined,
    includeInactive: false,
    acceptLanguage: local,
  })

  const categories = categoriesData?.data ?? []
  const programs = useMemo(
    () => sortByDisplayOrder(programsData?.data ?? []),
    [programsData?.data]
  )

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
            className="flex items-center gap-2 text-[11.5px] font-bold tracking-[0.2em] text-[#267D32] uppercase"
          >
            <Link href={`/${local}`} className="hover:underline">
              {t.programsPage.breadcrumbHome}
            </Link>
            <span aria-hidden="true">·</span>
            <span>{t.programsPage.breadcrumbPrograms}</span>
          </nav>

          <h1
            id="programs-page-heading"
            className="mt-3 font-serif text-[40px] leading-[1.08] font-semibold text-[#1A3419] sm:text-[50px] lg:text-[56px]"
          >
            {t.programsPage.headingBefore}{' '}
            <span className="text-[#267D32] italic">
              {t.programsPage.headingAccent}
            </span>
          </h1>

          <p className="mt-2.5 max-w-[540px] text-[14.5px] leading-[1.6] text-[#1A3419]/75 sm:text-[15.5px]">
            {t.programsPage.subtitle}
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
              className={`inline-flex h-9 items-center rounded-full px-5 text-[12px] font-bold tracking-[0.08em] uppercase transition-colors ${
                selectedCategoryId === null
                  ? 'bg-[#267D32] text-white'
                  : 'border border-[#1A3419]/25 bg-white/60 text-[#1A3419] hover:border-[#267D32] hover:bg-white'
              }`}
            >
              {t.programsPage.allTab}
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
                {programs.length === 1
                  ? t.programsPage.programSingular
                  : t.programsPage.programsPlural}
              </span>
            </span>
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
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            viewport={MOTION_VIEWPORT}
            className="mt-8 grid grid-cols-1 gap-x-3 gap-y-[26px] md:grid-cols-2 lg:grid-cols-3"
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
          <div className="mt-8 rounded-3xl border border-[#1A3419]/10 bg-[#F6F3EC] px-6 py-12 text-center">
            <p className="text-[15px] text-[#1A3419]/75">
              {t.programsPage.empty}
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
