'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useMemo } from 'react'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import { PackageCard } from '@/components/UserComp/Home/Packages/PackageCard'
import { enrichPackagePrograms, usePackages } from '@/features/packages'
import { usePrograms } from '@/features/programs'
import { getTranslations } from '@/shared/i18n'
import { sortByDisplayOrder } from '@/shared/utils/displayOrder'
import {
  MOTION_VIEWPORT,
  staggerContainerVariants,
  staggerItemVariants,
} from '@/shared/utils/motion'

interface PackageListProps {
  local?: string
}

export function PackageList({ local = 'en' }: PackageListProps) {
  const t = getTranslations(local)
  const { data, isLoading } = usePackages({
    PageNumber: 1,
    PageSize: 100,
    includeInactive: false,
    acceptLanguage: local,
  })
  const { data: programsData } = usePrograms({
    PageNumber: 1,
    PageSize: 100,
    includeInactive: false,
    acceptLanguage: local,
  })

  const packages = useMemo(() => {
    const rawPackages = sortByDisplayOrder(data?.data ?? [])
    const allPrograms = sortByDisplayOrder(programsData?.data ?? [])
    return rawPackages.map((pkg) => ({
      ...pkg,
      programs: enrichPackagePrograms(pkg.programs, allPrograms),
    }))
  }, [data?.data, programsData?.data])

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <section
        aria-labelledby="packages-page-heading"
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
              {t.packagesPage.breadcrumbHome}
            </Link>
            <span aria-hidden="true">·</span>
            <span>{t.packagesPage.breadcrumbPackages}</span>
          </nav>

          <h1
            id="packages-page-heading"
            className="mt-3 font-serif text-[40px] leading-[1.08] font-normal text-[#1A3419] sm:text-[50px] lg:text-[56px]"
          >
            {t.packagesPage.headingBefore}{' '}
            <span className="text-[#267D32] italic">
              {t.packagesPage.headingAccent}
            </span>
          </h1>

          <p className="mt-2.5 max-w-[540px] text-[14.5px] leading-[1.6] text-[#1A3419]/75 sm:text-[15.5px]">
            {t.packagesPage.subtitle}
          </p>
        </motion.div>

        {isLoading ? (
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((skeleton) => (
              <div
                key={skeleton}
                className="h-[520px] animate-pulse rounded-[24px] bg-[#E5F2C5]/40"
              />
            ))}
          </div>
        ) : packages.length > 0 ? (
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            viewport={MOTION_VIEWPORT}
            className="mt-8 grid grid-cols-1 gap-x-6 gap-y-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {packages.map((pkg) => (
              <motion.div
                key={pkg.id}
                variants={staggerItemVariants}
                className="h-full"
              >
                <PackageCard pkg={pkg} local={local} fullWidth />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="mt-8 rounded-3xl border border-[#1A3419]/10 bg-[#F6F3EC] px-6 py-12 text-center">
            <p className="text-[15px] text-[#1A3419]/75">
              {t.packagesPage.empty}
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
