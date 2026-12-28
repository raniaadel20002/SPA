'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FiArrowRight, FiImage, FiShoppingCart, FiX } from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import {
  useBookingCartStore,
  useCartHydrated,
  type CartBookingItem,
} from '@/features/bookings'
import { getTranslations } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { BookingCartItemCard } from './BookingCartItemCard'

interface BookingCartViewProps {
  local?: string
}

function SummaryThumbnail({ item }: { item: CartBookingItem }) {
  const resolved = resolveMediaUrl(item.imageUrl)
  const [failed, setFailed] = useState(false)
  const src = resolved && !failed ? resolved : null

  return (
    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#E5F2C5]/40 text-[#1A3419]/45">
      {src ? (
        <Image
          src={src}
          alt={item.title}
          fill
          unoptimized={/^https?:\/\//i.test(src)}
          sizes="44px"
          onError={() => setFailed(true)}
          className="object-cover"
        />
      ) : (
        <FiImage size={16} aria-hidden="true" />
      )}
    </div>
  )
}

export function BookingCartView({ local = 'en' }: BookingCartViewProps) {
  const t = getTranslations(local)
  const hydrated = useCartHydrated()
  const items = useBookingCartStore((state) => state.items)
  const updateItemPersons = useBookingCartStore(
    (state) => state.updateItemPersons
  )
  const removeItem = useBookingCartStore((state) => state.removeItem)

  const displayItems = hydrated ? items : []
  const currency = displayItems[0]?.currency ?? '€'
  const totalAmount = displayItems.reduce(
    (sum, item) => sum + item.unitPrice * item.totalPersons,
    0
  )

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <div className="mx-auto max-w-[1640px] px-5 pt-6 pb-20 sm:px-8 sm:pt-8 lg:px-16 lg:pb-24 xl:px-[104px]">
        <header>
          <h1 className="font-serif text-[38px] leading-[1.08] font-normal text-[#1A3419] sm:text-[50px]">
            {t.bookingCart.headingBefore}{' '}
            <span className="text-[#267D32] italic">
              {t.bookingCart.headingAccent}
            </span>
          </h1>
          <p className="mt-2 text-sm text-[#1A3419]/75 sm:text-base">
            {t.bookingCart.subtitle}
          </p>
        </header>

        {!hydrated ? (
          <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="h-56 animate-pulse rounded-[22px] bg-[#E5F2C5]/40 lg:col-span-8" />
            <div className="h-72 animate-pulse rounded-[24px] bg-[#E5F2C5]/40 lg:col-span-4" />
          </div>
        ) : displayItems.length === 0 ? (
          <div className="mt-8 rounded-[24px] border border-[#1A3419]/10 bg-white/85 px-6 py-14 text-center shadow-[0_10px_28px_rgba(26,52,25,0.05)]">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E5F2C5] text-[#267D32]">
              <FiShoppingCart size={24} aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-serif text-3xl font-normal text-[#1A3419]">
              {t.bookingCart.emptyTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#1A3419]/70">
              {t.bookingCart.emptyDescription}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={`/${local}/programs`}
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#267D32] px-7 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#1A3419]"
              >
                {t.bookingCart.browsePrograms}
              </Link>
              <Link
                href={`/${local}/packages`}
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#1A3419]/20 bg-white px-7 text-xs font-bold tracking-[0.08em] text-[#1A3419] uppercase transition-colors hover:border-[#267D32]"
              >
                {t.bookingCart.browsePackages}
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {displayItems.map((item) => (
                <BookingCartItemCard
                  key={item.uid}
                  item={item}
                  local={local}
                  onUpdatePersons={updateItemPersons}
                  onRemove={removeItem}
                />
              ))}

              <div className="pt-4 text-center">
                <Link
                  href={`/${local}/booking/checkout`}
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(180deg,#267D32_0%,#1A3419_100%)] px-9 text-xs font-bold tracking-[0.08em] text-white uppercase shadow-[0_8px_20px_rgba(26,52,25,0.18)] transition-opacity hover:opacity-95"
                >
                  <span>{t.bookingCart.proceedToCheckout}</span>
                  <FiArrowRight size={15} aria-hidden="true" />
                </Link>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#1A3419]/65">
                  {t.bookingCart.trustNotes.map((note) => (
                    <span key={note} className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#BDE64A]"
                      />
                      <span>{note}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:self-start">
              <div className="rounded-[24px] border border-[#1A3419]/10 bg-[#F7EFE6] p-6 shadow-[0_12px_30px_rgba(26,52,25,0.06)]">
                <h2 className="font-serif text-[26px] font-medium text-[#1A3419]">
                  {t.bookingCart.summaryHeading}
                </h2>

                <div className="mt-4 space-y-2.5">
                  {displayItems.map((item) => (
                    <div
                      key={`summary-${item.uid}`}
                      className="flex items-center justify-between gap-2.5 rounded-xl bg-white p-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <SummaryThumbnail item={item} />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#1A3419]">
                            {item.title}
                          </p>
                          {(item.selectedDate || item.selectedTime) && (
                            <p className="mt-0.5 text-[11px] text-[#1A3419]/60">
                              {[item.selectedDate, item.selectedTime]
                                .filter(Boolean)
                                .join(' · ')}
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.uid)}
                        aria-label={`${t.bookingCart.removeAriaPrefix} ${item.title}`}
                        className="shrink-0 p-1 text-[#1A3419]/50 transition-colors hover:text-[#1A3419]"
                      >
                        <FiX size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-5 border-t border-[#1A3419]/10 pt-4">
                  <p className="text-[10.5px] font-bold tracking-[0.14em] text-[#267D32] uppercase">
                    {t.bookingCart.itemsHeading}
                  </p>
                  <div className="mt-2 space-y-1.5 text-xs text-[#1A3419]/80">
                    {displayItems.map((item) => (
                      <div
                        key={`line-${item.uid}`}
                        className="flex items-center justify-between"
                      >
                        <span>
                          {item.totalPersons} × {item.currency} {item.unitPrice}
                        </span>
                        <span className="font-semibold text-[#1A3419]">
                          {item.currency} {item.unitPrice * item.totalPersons}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-[#1A3419]/10 pt-4">
                  <p className="text-[10.5px] font-bold tracking-[0.14em] text-[#267D32] uppercase">
                    {t.bookingCart.extraServices}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-xs text-[#1A3419]/80">
                    <span>{t.bookingCart.pickupTransfer}</span>
                    <span className="font-semibold text-[#267D32]">
                      {t.bookingCart.freeLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#E5F2C5] px-4 py-3.5 text-[#1A3419]">
                  <span className="text-sm font-medium">
                    {t.bookingCart.total}
                  </span>
                  <span className="text-2xl font-bold">
                    {currency} {totalAmount}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  )
}
