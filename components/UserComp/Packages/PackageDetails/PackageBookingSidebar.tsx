'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import {
  FiArrowRight,
  FiCheck,
  FiMinus,
  FiPlus,
  FiShoppingCart,
} from 'react-icons/fi'
import { toast } from 'sonner'
import { DirectBookingModal } from '@/components/UserComp/Booking/BookingForm/DirectBookingModal'
import { BookingSuccessModal } from '@/components/UserComp/Booking/BookingSuccessModal'
import {
  getTodayBookingDate,
  isPastBookingDate,
  useBookingCartStore,
  useTodayBookingDate,
  type Booking,
  type BookingEntityKind,
} from '@/features/bookings'
import { getTranslations } from '@/shared/i18n'
import { SidebarDateTimePicker } from './SidebarDateTimePicker'

interface PackageBookingSidebarProps {
  entityId: number
  entityKind: BookingEntityKind
  packageName: string
  categoryLabel?: string
  imageUrl?: string | null
  currency: string
  price: number
  priceAfterDiscount: number
  local: string
}

export function PackageBookingSidebar({
  entityId,
  entityKind,
  packageName,
  categoryLabel,
  imageUrl,
  currency,
  price,
  priceAfterDiscount,
  local,
}: PackageBookingSidebarProps) {
  const t = getTranslations(local)
  const addItemToCart = useBookingCartStore((state) => state.addItem)
  const minBookingDate = useTodayBookingDate()

  const [dateTimeOpen, setDateTimeOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState<string>('18:00')
  const [guests, setGuests] = useState(1)
  const [bookingModalOpen, setBookingModalOpen] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null)

  const hasDiscount = price > priceAfterDiscount && priceAfterDiscount > 0
  const unitPrice = priceAfterDiscount > 0 ? priceAfterDiscount : price
  const totalPrice = unitPrice * guests
  const hasPastDate =
    Boolean(minBookingDate) && isPastBookingDate(selectedDate, minBookingDate)

  const validateSidebarDate = (): boolean => {
    const effectiveToday = minBookingDate || getTodayBookingDate()
    if (selectedDate && isPastBookingDate(selectedDate, effectiveToday)) {
      toast.error(t.bookingCheckout.validationPastDate, {
        id: 'booking-past-date',
        position: 'top-center',
      })
      return false
    }
    return true
  }

  const handleReserveClick = () => {
    if (!validateSidebarDate()) return
    setBookingModalOpen(true)
  }

  const handleDirectBookingSuccess = (booking: Booking) => {
    setBookingModalOpen(false)
    setConfirmedBooking(booking)
  }

  const handleAddToCart = () => {
    if (!validateSidebarDate()) return
    addItemToCart({
      kind: entityKind,
      entityId,
      title: packageName,
      categoryLabel,
      imageUrl,
      unitPrice,
      currency,
      totalPersons: guests,
      selectedDate: selectedDate || undefined,
      selectedTime,
    })
    toast.success(`${packageName} ${t.bookingSidebar.addedToCartSuffix}`, {
      position: 'top-center',
    })
  }

  return (
    <>
      <aside className="lg:sticky lg:top-24">
        <div className="rounded-[24px] border border-[#1A3419]/12 bg-white p-6 shadow-[0_14px_34px_rgba(26,52,25,0.08)]">
          <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#1A3419]/55 uppercase">
            {t.bookingSidebar.from}
          </p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="text-[40px] leading-none font-bold text-[#1A3419]">
              {currency}
              {unitPrice}
            </span>
            {hasDiscount && (
              <span className="text-base font-medium text-[#1A3419]/40 line-through">
                {currency}
                {price}
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-[#1A3419]/60">
            {t.bookingSidebar.perPerson}
          </p>

          <SidebarDateTimePicker
            open={dateTimeOpen}
            onToggleOpen={() => setDateTimeOpen((prev) => !prev)}
            selectedDate={selectedDate}
            minBookingDate={minBookingDate}
            hasPastDate={hasPastDate}
            pastDateErrorText={t.bookingCheckout.validationPastDate}
            selectedTime={selectedTime}
            onDateChange={setSelectedDate}
            onTimeChange={setSelectedTime}
            selectDateLabel={t.bookingSidebar.selectDate}
            pickADateLabel={t.bookingSidebar.pickADate}
            selectBookingDateLabel={t.bookingSidebar.selectBookingDate}
            selectTimeLabel={t.bookingSidebar.selectTime}
          />

          <div className="mt-5 flex items-center justify-between border-b border-[#1A3419]/10 py-3.5">
            <span className="text-[10.5px] font-semibold tracking-[0.14em] text-[#1A3419]/65 uppercase">
              {t.bookingSidebar.guests}
            </span>
            <div className="inline-flex items-center gap-3 rounded-full border border-[#1A3419]/15 bg-[#F8F8EF] px-2 py-1">
              <button
                type="button"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                aria-label={t.bookingSidebar.decreaseGuests}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1A3419] hover:bg-[#E5F2C5]"
              >
                <FiMinus size={12} />
              </button>
              <span className="min-w-4 text-center text-xs font-semibold text-[#1A3419]">
                {guests}
              </span>
              <button
                type="button"
                onClick={() => setGuests((g) => g + 1)}
                aria-label={t.bookingSidebar.increaseGuests}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1A3419] hover:bg-[#E5F2C5]"
              >
                <FiPlus size={12} />
              </button>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-[#1A3419]/70">
              {t.bookingSidebar.total} ({guests} × {currency}
              {unitPrice})
            </span>
            <span className="text-2xl font-bold text-[#1A3419]">
              {currency}
              {totalPrice}
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={handleReserveClick}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#BDE64A] px-5 text-xs font-bold tracking-wide text-[#1A3419] uppercase transition-colors hover:bg-[#a9d935]"
            >
              <span>{t.bookingSidebar.reserveNow}</span>
              <FiArrowRight size={14} />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={handleAddToCart}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#1A3419] px-5 text-xs font-bold tracking-wide text-white uppercase transition-colors hover:bg-[#267D32]"
            >
              <FiShoppingCart size={14} />
              <span>{t.bookingSidebar.addToCart}</span>
            </motion.button>
          </div>

          <div className="mt-4 space-y-2 rounded-2xl bg-[#E5F2C5]/75 p-3.5 text-xs text-[#1A3419]">
            {t.bookingSidebar.benefits.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <FiCheck size={13} className="shrink-0 text-[#267D32]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-2.5 text-center text-[11px] text-[#1A3419]/60">
          {t.bookingSidebar.needHelp}{' '}
          <Link
            href={`/${local}/contact`}
            className="underline hover:text-[#267D32]"
          >
            {t.bookingSidebar.contactUs}
          </Link>{' '}
          · {t.bookingSidebar.whatsappNote}
        </p>
      </aside>

      <DirectBookingModal
        open={bookingModalOpen}
        local={local}
        entityKind={entityKind}
        entityId={entityId}
        title={packageName}
        guests={guests}
        unitPrice={unitPrice}
        currency={currency}
        defaultBookingDate={selectedDate}
        onClose={() => setBookingModalOpen(false)}
        onSuccess={handleDirectBookingSuccess}
      />

      <BookingSuccessModal
        open={Boolean(confirmedBooking)}
        booking={confirmedBooking}
        local={local}
        onClose={() => setConfirmedBooking(null)}
      />
    </>
  )
}
