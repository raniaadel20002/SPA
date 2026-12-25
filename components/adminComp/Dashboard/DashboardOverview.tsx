'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  FiArrowRight,
  FiBookOpen,
  FiCalendar,
  FiHelpCircle,
  FiImage,
  FiLayers,
  FiMessageSquare,
  FiPackage,
  FiSettings,
  FiShield,
  FiSliders,
} from 'react-icons/fi'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import { useAdmins } from '@/features/admins'
import { useBlogs } from '@/features/blogs'
import { useBookings } from '@/features/bookings'
import { useCategories } from '@/features/categories'
import { useWebsiteFAQs } from '@/features/faqs'
import { useGalleryImages } from '@/features/gallery'
import { useHeroImages } from '@/features/hero-images'
import { usePackages } from '@/features/packages'
import { usePrograms } from '@/features/programs'
import {
  useAdminPackageReviews,
  useAdminProgramReviews,
} from '@/features/reviews'
import { useSettings } from '@/features/settings'

export function DashboardOverview() {
  const [locale, setLocale] = useState('en')

  const heroQuery = useHeroImages({ acceptLanguage: locale })
  const categoriesQuery = useCategories({
    pageNumber: 1,
    pageSize: 50,
    acceptLanguage: locale,
  })
  const programsQuery = usePrograms({
    includeInactive: true,
    acceptLanguage: locale,
  })
  const packagesQuery = usePackages({
    includeInactive: true,
    acceptLanguage: locale,
  })
  const galleryQuery = useGalleryImages()
  const blogsQuery = useBlogs({ acceptLanguage: locale })
  const bookingsQuery = useBookings({ PageNumber: 1, PageSize: 50 })
  const faqsQuery = useWebsiteFAQs({ acceptLanguage: locale })
  const packageReviewsQuery = useAdminPackageReviews({
    PageNumber: 1,
    PageSize: 50,
  })
  const programReviewsQuery = useAdminProgramReviews({
    PageNumber: 1,
    PageSize: 50,
  })
  const settingsQuery = useSettings({ PageNumber: 1, PageSize: 50 })
  const adminsQuery = useAdmins()

  const cards = [
    {
      label: 'Bookings',
      count: bookingsQuery.data?.data?.length,
      isLoading: bookingsQuery.isLoading,
      href: '/admin/bookings',
      icon: FiCalendar,
    },
    {
      label: 'Hero Images',
      count: heroQuery.data?.data?.length,
      isLoading: heroQuery.isLoading,
      href: '/admin/hero-images',
      icon: FiSliders,
    },
    {
      label: 'Categories',
      count: categoriesQuery.data?.data?.length,
      isLoading: categoriesQuery.isLoading,
      href: '/admin/categories',
      icon: FiLayers,
    },
    {
      label: 'Programs',
      count: programsQuery.data?.data?.length,
      isLoading: programsQuery.isLoading,
      href: '/admin/programs',
      icon: FiLayers,
    },
    {
      label: 'Packages',
      count: packagesQuery.data?.data?.length,
      isLoading: packagesQuery.isLoading,
      href: '/admin/packages',
      icon: FiPackage,
    },
    {
      label: 'Gallery Photos',
      count: galleryQuery.data?.data?.length,
      isLoading: galleryQuery.isLoading,
      href: '/admin/gallery',
      icon: FiImage,
    },
    {
      label: 'Blog Articles',
      count: blogsQuery.data?.data?.length,
      isLoading: blogsQuery.isLoading,
      href: '/admin/blogs',
      icon: FiBookOpen,
    },
    {
      label: 'Website FAQs',
      count: faqsQuery.data?.data?.length,
      isLoading: faqsQuery.isLoading,
      href: '/admin/faqs',
      icon: FiHelpCircle,
    },
    {
      label: 'Reviews',
      count:
        (packageReviewsQuery.data?.data?.length ?? 0) +
        (programReviewsQuery.data?.data?.length ?? 0),
      isLoading:
        packageReviewsQuery.isLoading || programReviewsQuery.isLoading,
      href: '/admin/reviews',
      icon: FiMessageSquare,
    },
    {
      label: 'Settings',
      count: settingsQuery.data?.data?.length,
      isLoading: settingsQuery.isLoading,
      href: '/admin/settings',
      icon: FiSettings,
    },
    {
      label: 'Admins',
      count: adminsQuery.data?.data?.length,
      isLoading: adminsQuery.isLoading,
      href: '/admin/admins',
      icon: FiShield,
    },
  ] as const

  return (
    <AdminShell
      title="Dashboard"
      subtitle="Overview of connected Lotus Spa Hurghada modules"
      locale={locale}
      onLocaleChange={setLocale}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#1A3419]/10 bg-[#F6F3EC] p-5 transition-all hover:-translate-y-0.5 hover:border-[#267D32]/40 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E5F2C5] text-[#267D32]">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <FiArrowRight
                  size={16}
                  className="text-[#1A3419]/40 transition-transform group-hover:translate-x-0.5 group-hover:text-[#267D32]"
                />
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold tracking-wider text-[#1A3419]/65 uppercase">
                  {card.label}
                </p>
                <p className="mt-1 text-[34px] leading-none font-medium text-[#1A3419]">
                  {card.isLoading ? '—' : (card.count ?? 0)}
                </p>
              </div>
            </Link>
          )
        })}
      </div>

      <section className="mt-8 rounded-2xl border border-[#1A3419]/10 bg-white/75 p-6">
        <h2 className="font-serif text-[24px] font-medium text-[#1A3419]">
          Awaiting Backend Support
        </h2>
        <p className="mt-1.5 text-sm text-[#1A3419]/75">
          The following modules from the architecture reference do not have
          backend API specifications yet and are not populated with mock data:
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            {
              name: 'Project Reviews',
              detail:
                'Package and program reviews are connected; overall project reviews API is still pending.',
            },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-[#1A3419]/10 bg-[#F8F8EF] p-4"
            >
              <p className="text-sm font-semibold text-[#1A3419]">
                {item.name}
              </p>
              <p className="mt-1 text-xs text-[#1A3419]/65">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </AdminShell>
  )
}
