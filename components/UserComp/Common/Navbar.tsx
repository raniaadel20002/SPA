'use client'

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import { FiGlobe, FiMenu, FiShoppingCart, FiX } from 'react-icons/fi'

interface NavbarProps {
  local?: string
}

const NAV_ITEMS = [
  { label: 'HOME', segment: '' },
  { label: 'PROGRAMS', segment: '/programs' },
  { label: 'GALLERY', segment: '/gallery' },
  { label: 'BLOGS', segment: '/blogs' },
  { label: 'ABOUT', segment: '/about' },
  { label: 'CONTACT', segment: '/contact' },
] as const

const SUPPORTED_LOCALES = ['en', 'fr', 'ru', 'ro', 'pl'] as const

export function Navbar({ local = 'en' }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 24
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled)
    }
  })

  const buildHref = (segment: string) => `/${local}${segment}`

  const handleLocaleSwitch = (targetLocale: string) => {
    setLangMenuOpen(false)
    if (!pathname) {
      router.push(`/${targetLocale}`)
      return
    }
    const segments = pathname.split('/')
    if (segments.length > 1 && segments[1]) {
      segments[1] = targetLocale
      router.push(segments.join('/'))
      return
    }
    router.push(`/${targetLocale}`)
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="h-[76px] w-full sm:h-[84px] lg:h-[124px]"
      />

      <motion.header
        initial={false}
        animate={{
          backgroundColor: isScrolled
            ? 'rgba(248, 248, 239, 0.92)'
            : 'rgba(248, 248, 239, 0)',
          boxShadow: isScrolled
            ? '0 8px 28px rgba(26, 52, 25, 0.08)'
            : '0 0 0 rgba(26, 52, 25, 0)',
          borderBottomColor: isScrolled
            ? 'rgba(26, 52, 25, 0.08)'
            : 'rgba(26, 52, 25, 0)',
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-0 z-50 w-full border-b ${
          isScrolled ? 'backdrop-blur-md' : ''
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1640px] items-center justify-between px-5 transition-[padding] duration-200 sm:px-8 lg:px-16 xl:px-[104px] ${
            isScrolled
              ? 'py-2.5 lg:py-3'
              : 'pt-4 pb-3 lg:pt-5 lg:pb-4'
          }`}
        >
          <Link
            href={buildHref('')}
            aria-label="Lotus Spa Hurghada Home"
            className="shrink-0 transition-opacity hover:opacity-85"
          >
            <Image
              src="/home/hero/logo.svg"
              alt="Lotus Spa Hurghada"
              width={182}
              height={102}
              preload
              className={`w-auto transition-[height] duration-200 ${
                isScrolled
                  ? 'h-10 sm:h-12 lg:h-[64px]'
                  : 'h-12 sm:h-14 lg:h-[88px]'
              }`}
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-18"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={buildHref(item.segment)}
                className="text-[15px] font-semibold tracking-[0.12em] text-[#1A3419] uppercase transition-colors hover:text-[#267D32]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="relative">
              <button
                type="button"
                aria-label="Select language"
                aria-expanded={langMenuOpen}
                onClick={() => setLangMenuOpen((prev) => !prev)}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#1A3419]/25 bg-white/50 px-4 text-[12.5px] font-semibold tracking-[0.08em] text-[#1A3419] backdrop-blur-sm transition-colors hover:border-[#267D32] hover:bg-white lg:h-11 lg:px-[18px] lg:text-[13px]"
              >
                <FiGlobe size={16} strokeWidth={1.6} aria-hidden="true" />
                <span>{local.toUpperCase()}</span>
              </button>

              {langMenuOpen && (
                <ul
                  aria-label="Language options"
                  className="absolute right-0 mt-2 w-24 overflow-hidden rounded-2xl border border-[#1A3419]/12 bg-white py-1 shadow-lg"
                >
                  {SUPPORTED_LOCALES.map((code) => (
                    <li key={code}>
                      <button
                        type="button"
                        onClick={() => handleLocaleSwitch(code)}
                        className={`block w-full px-4 py-2 text-left text-xs font-semibold tracking-[0.1em] uppercase transition-colors hover:bg-[#F8F8EF] ${
                          code === local.toLowerCase()
                            ? 'text-[#267D32]'
                            : 'text-[#1A3419]'
                        }`}
                      >
                        {code.toUpperCase()}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link
              href={buildHref('/programs')}
              aria-label="View selected treatments"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1A3419]/25 bg-white/50 text-[#1A3419] backdrop-blur-sm transition-colors hover:border-[#267D32] hover:bg-white lg:h-11 lg:w-11"
            >
              <FiShoppingCart size={18} strokeWidth={1.6} aria-hidden="true" />
            </Link>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#267D32] text-white shadow-sm transition-colors hover:bg-[#1A3419] lg:hidden"
            >
              {mobileMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              aria-label="Mobile navigation"
              className="mx-5 mt-1 mb-3 rounded-2xl border border-[#1A3419]/10 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:mx-8 lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={buildHref(item.segment)}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block rounded-xl px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#1A3419] uppercase transition-colors hover:bg-[#F8F8EF] hover:text-[#267D32]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}
