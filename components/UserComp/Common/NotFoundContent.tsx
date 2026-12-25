'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'

interface NotFoundContentProps {
  local?: string
}

export function NotFoundContent({ local = 'en' }: NotFoundContentProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#F8F8EF]">
      <Image
        src="/home/hero/091b0f93-13d0-405e-a96b-a8863b42b247 1.svg"
        alt=""
        width={122}
        height={578}
        aria-hidden="true"
        className="pointer-events-none absolute top-[96px] left-0 z-10 hidden w-[74px] select-none sm:block lg:top-[116px] lg:w-[112px] xl:w-[122px]"
      />

      <Navbar local={local} />

      <main className="relative z-20 mx-auto flex w-full max-w-[1640px] flex-1 items-center justify-center px-5 py-14 sm:px-8 sm:py-20 lg:px-16 xl:px-[104px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex max-w-[580px] flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#E5F2C5] px-4 py-1.5 text-[12.5px] font-medium text-[#1A3419] sm:text-[13px]">
            <Image
              src="/home/hero/Lotus icon.svg"
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0"
            />
            <span>404 · Page Not Found</span>
          </div>

          <h1 className="mt-6 font-serif text-[46px] leading-[1.03] font-medium tracking-[-0.01em] text-[#1A3419] sm:text-[64px] lg:text-[74px]">
            Lost Your Way
            <span className="block font-normal text-[#267D32] italic">
              in Tranquility
            </span>
          </h1>

          <p className="mt-5 max-w-[460px] text-[15.5px] leading-[1.65] text-[#1A3419]/80 sm:text-[17px]">
            The page you are looking for could not be found or may have been
            moved. Return to the homepage to explore our spa programs and
            packages.
          </p>

          <Link
            href={`/${local}`}
            className="mt-8 inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-[#267D32] px-8 text-[15px] font-medium text-white shadow-[0_10px_24px_rgba(38,125,50,0.22)] transition-colors hover:bg-[#1A3419]"
          >
            <span>Return to Homepage</span>
            <FiArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </motion.div>
      </main>
    </div>
  )
}
