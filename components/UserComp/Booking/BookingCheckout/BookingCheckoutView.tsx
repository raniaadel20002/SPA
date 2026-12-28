'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { FiChevronRight, FiImage, FiShoppingCart } from 'react-icons/fi'
import { Navbar } from '@/components/UserComp/Common/Navbar'
import {
  formatBookingTimeDisplay,
  isPastBookingDate,
  useBookingCartStore,
  useCartHydrated,
  useTodayBookingDate,
  type Booking,
  type CartBookingItem,
} from '@/features/bookings'
import { getTranslations } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { BookingForm } from '../BookingForm/BookingForm'
import { BookingSuccessModal } from '../BookingSuccessModal'

interface BookingCheckoutViewProps {
  local?: string
}

function CheckoutBannerThumbnail({ item }: { item: CartBookingItem }) {
  const resolved = resolveMediaUrl(item.imageUrl)
  const [failed, setFailed] = useState(false)
  const src = resolved && !failed ? resolved : null

  return (
    <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#E5F2C5]/40 text-[#1A3419]/45">
      {src ? (
        <Image
          src={src}
          alt={item.title}
          fill
          unoptimized={/^https?:\/\//i.test(src)}
          sizes="(max-width: 1024px) 100vw, 380px"
          onError={() => setFailed(true)}
          className="object-cover object-center"
        />
      ) : (
        <FiImage size={26} aria-hidden="true" />
      )}
    </div>
  )
}

export function BookingCheckoutView({ local = 'en' }: BookingCheckoutViewProps) {
  const t = getTranslations(local)
  const router = useRouter()
  const hydrated = useCartHydrated()
  const items = useBookingCartStore((state) => state.items)
  const clearCart = useBookingCartStore((state) => state.clearCart)
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null)

  const displayItems = hydrated ? items : []
  const currency = displayItems[0]?.currency ?? '€'
  const totalAmount = displayItems.reduce(
    (sum, item) => sum + item.unitPrice * item.totalPersons,
    0
  )
  const minBookingDate = useTodayBookingDate()
  const rawDefaultDate =
    displayItems.find((item) => item.selectedDate)?.selectedDate ?? ''
  const defaultBookingDate =
    minBookingDate && isPastBookingDate(rawDefaultDate, minBookingDate)
      ? ''
      : rawDefaultDate
  const defaultBookingTime =
    displayItems.find((item) => item.selectedTime)?.selectedTime ?? ''

  const handleBookingSuccess = (booking: Booking) => {
    setConfirmedBooking(booking)
    clearCart()
  }

  const handleCloseSuccess = () => {
    setConfirmedBooking(null)
    router.push(`/${local}`)
  }

  return (
    <div className="min-h-screen w-full bg-[#F8F8EF]">
      <Navbar local={local} />

      <div className="mx-auto max-w-[1640px] px-5 pt-4 pb-20 sm:px-8 sm:pt-6 lg:px-16 lg:pb-24 xl:px-[104px]">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#1A3419]/65"
        >
          <Link href={`/${local}`} className="hover:text-[#267D32]">
            {t.bookingCheckout.breadcrumbHome}
          </Link>
          <FiChevronRight size={13} aria-hidden="true" />
          <Link href={`/${local}/booking`} className="hover:text-[#267D32]">
            {t.bookingCheckout.breadcrumbCart}
          </Link>
          <FiChevronRight size={13} aria-hidden="true" />
          <span className="font-medium text-[#1A3419]">
            {t.bookingCheckout.breadcrumbCheckout}
          </span>
        </nav>

        {!hydrated ? (
          <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="h-[500px] animate-pulse rounded-[24px] bg-[#E5F2C5]/40 lg:col-span-7" />
            <div className="h-[500px] animate-pulse rounded-[24px] bg-[#E5F2C5]/40 lg:col-span-5" />
          </div>
        ) : displayItems.length === 0 && !confirmedBooking ? (
          <div className="mt-8 rounded-[24px] border border-[#1A3419]/10 bg-white/85 px-6 py-14 text-center shadow-[0_10px_28px_rgba(26,52,25,0.05)]">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E5F2C5] text-[#267D32]">
              <FiShoppingCart size={24} aria-hidden="true" />
            </div>
            <h1 className="mt-4 font-serif text-3xl font-normal text-[#1A3419]">
              {t.bookingCheckout.emptyCheckoutTitle}
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#1A3419]/70">
              {t.bookingCheckout.emptyCheckoutDescription}
            </p>
            <Link
              href={`/${local}/booking`}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#267D32] px-7 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#1A3419]"
            >
              {t.bookingCheckout.backToCart}
            </Link>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12">
            <section className="rounded-[24px] border border-[#1A3419]/10 bg-white p-6 shadow-[0_12px_30px_rgba(26,52,25,0.05)] sm:p-8 lg:col-span-7">
              <BookingForm
                items={displayItems.map((item) => ({
                  kind: item.kind,
                  entityId: item.entityId,
                  totalPersons: item.totalPersons,
                  timeFrom: item.selectedTime,
                }))}
                local={local}
                defaultBookingDate={defaultBookingDate}
                defaultBookingTime={defaultBookingTime}
                onSuccess={handleBookingSuccess}
              />
            </section>

            <aside className="lg:col-span-5 lg:self-start">
              <div className="rounded-[24px] border border-[#1A3419]/10 bg-white p-6 shadow-[0_12px_30px_rgba(26,52,25,0.05)] sm:p-7">
                <h2 className="font-serif text-[28px] leading-[1.15] font-normal text-[#1A3419]">
                  {t.bookingCheckout.bookingDetails}
                </h2>

                <div className="mt-5 space-y-6">
                  {displayItems.map((item) => (
                    <div
                      key={`checkout-${item.uid}`}
                      className="border-b border-[#1A3419]/10 pb-5 last:border-b-0 last:pb-0"
                    >
                      <CheckoutBannerThumbnail item={item} />
                      <h3 className="mt-3 font-serif text-xl font-semibold text-[#1A3419]">
                        {item.title}
                      </h3>

                      <div className="mt-2.5 space-y-1.5 text-xs text-[#1A3419]/75">
                        {item.selectedDate && (
                          <div className="flex items-center justify-between">
                            <span>{t.bookingCheckout.dateLabel}</span>
                            <span className="font-semibold text-[#1A3419]">
                              {item.selectedDate}
                            </span>
                          </div>
                        )}
                        {item.selectedTime && (
                          <div className="flex items-center justify-between">
                            <span>{t.bookingCheckout.timeLabel}</span>
                            <span className="font-semibold text-[#1A3419]">
                              {formatBookingTimeDisplay(item.selectedTime)}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <span>{t.bookingCheckout.guestsLabel}</span>
                          <span className="font-semibold text-[#1A3419]">
                            {item.totalPersons}
                          </span>
                        </div>
                        <p className="font-semibold text-[#267D32]">
                          {item.kind === 'package'
                            ? t.bookingCart.packageBadge
                            : t.bookingCart.programBadge}
                        </p>
                        <div className="flex items-center justify-between pt-0.5">
                          <span>
                            {item.totalPersons} × {item.currency}
                            {item.unitPrice}
                          </span>
                          <span className="text-sm font-bold text-[#1A3419]">
                            {item.currency}
                            {item.unitPrice * item.totalPersons}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between rounded-2xl bg-[#E5F2C5] px-4 py-3.5 text-[#1A3419]">
                  <span className="text-sm font-medium">
                    {t.bookingCheckout.total}
                  </span>
                  <span className="text-2xl font-bold">
                    {currency}
                    {totalAmount}
                  </span>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>

      <BookingSuccessModal
        open={Boolean(confirmedBooking)}
        booking={confirmedBooking}
        local={local}
        onClose={handleCloseSuccess}
      />
    </div>
  )
}
