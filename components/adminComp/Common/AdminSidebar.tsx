'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  FiBookOpen,
  FiCalendar,
  FiGrid,
  FiHelpCircle,
  FiImage,
  FiLayers,
  FiMessageSquare,
  FiPackage,
  FiSettings,
  FiShield,
  FiSliders,
  FiX,
} from 'react-icons/fi'

interface AdminSidebarProps {
  open: boolean
  onClose: () => void
}

const ACTIVE_NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: FiGrid },
  { label: 'Bookings', href: '/admin/bookings', icon: FiCalendar },
  { label: 'Hero Images', href: '/admin/hero-images', icon: FiSliders },
  { label: 'Categories', href: '/admin/categories', icon: FiLayers },
  { label: 'Programs', href: '/admin/programs', icon: FiLayers },
  { label: 'Packages', href: '/admin/packages', icon: FiPackage },
  { label: 'Gallery', href: '/admin/gallery', icon: FiImage },
  { label: 'Blogs', href: '/admin/blogs', icon: FiBookOpen },
  { label: 'Website FAQs', href: '/admin/faqs', icon: FiHelpCircle },
  { label: 'Reviews', href: '/admin/reviews', icon: FiMessageSquare },
  { label: 'Settings', href: '/admin/settings', icon: FiSettings },
  { label: 'Admins', href: '/admin/admins', icon: FiShield },
] as const

const PENDING_NAV_ITEMS: ReadonlyArray<{
  label: string
  icon: typeof FiMessageSquare
}> = []

export function AdminSidebar({ open, onClose }: AdminSidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {open && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-[#1A3419]/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        aria-label="Admin navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#1A3419] text-white transition-transform duration-200 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/home/footer/logo.svg"
              alt="Lotus Spa Admin"
              width={110}
              height={62}
              className="h-14 w-auto"
            />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"
          >
            <FiX size={16} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <p className="px-3 text-[10px] font-semibold tracking-[0.2em] text-[#BDE64A]/80 uppercase">
            Management
          </p>
          <ul className="mt-2 space-y-1">
            {ACTIVE_NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive =
                pathname === item.href || pathname?.startsWith(`${item.href}/`)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#BDE64A] text-[#1A3419]'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon size={17} aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>

          <p className="mt-6 px-3 text-[10px] font-semibold tracking-[0.2em] text-white/45 uppercase">
            Pending Backend API
          </p>
          <ul className="mt-2 space-y-1">
            {PENDING_NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <li
                  key={item.label}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2 text-[13px] text-white/45"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={16} aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9.5px] font-semibold uppercase">
                    Pending
                  </span>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-white/10 p-4">
          <Link
            href="/en"
            className="flex h-9 w-full items-center justify-center rounded-full border border-white/25 text-xs font-medium text-white/85 transition-colors hover:border-[#BDE64A] hover:text-[#BDE64A]"
          >
            View Public Website
          </Link>
        </div>
      </aside>
    </>
  )
}
