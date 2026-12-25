'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import {
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiMinus,
  FiPlus,
  FiShoppingCart,
} from 'react-icons/fi'
import { toast } from 'sonner'
import { DirectBookingModal } from '@/components/UserComp/Booking/BookingForm/DirectBookingModal'
import { BookingSuccessModal } from '@/components/UserComp/Booking/BookingSuccessModal'
import {
  useBookingCartStore,
  type Booking,
  type BookingEntityKind,
} from '@/features/bookings'
import { getTranslations } from '@/shared/i18n'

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

const TIME_SLOTS = [
  '10:00', '11:00', '12:00', '13:00', '14:00', '15:00',
  '16:00', '17:00', '18:00', '19:00', '20:00', '21:00',
] as const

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

  const [dateTimeOpen, setDateTimeOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState<string>('18:00')
  const [guests, setGuests] = useState(1)
  const [bookingModalOpen, setBookingModalOpen] = useState(false)
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null)

  const hasDiscount = price > priceAfterDiscount && priceAfterDiscount > 0
  const unitPrice = priceAfterDiscount > 0 ? priceAfterDiscount : price
  const totalPrice = unitPrice * guests

  const handleReserveClick = () => {
    setBookingModalOpen(true)
  }

  const handleDirectBookingSuccess = (booking: Booking) => {
    setBookingModalOpen(false)
    setConfirmedBooking(booking)
  }

  const handleAddToCart = () => {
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

      <div className="mt-5">
        <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#1A3419]/65 uppercase">
          {t.bookingSidebar.selectDate}
        </p>

        <div className="mt-2">
          <button
            type="button"
            onClick={() => setDateTimeOpen((prev) => !prev)}
            aria-expanded={dateTimeOpen}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[#1A3419]/15 bg-[#F8F8EF] px-4 text-xs font-semibold text-[#1A3419] transition-colors hover:border-[#267D32] hover:bg-[#E5F2C5]/40"
          >
            <span>
              {selectedDate
                ? `${selectedDate} · ${selectedTime}`
                : t.bookingSidebar.pickADate}
            </span>
            <FiCalendar size={14} className="text-[#1A3419]" />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {dateTimeOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="mt-3 space-y-4 pt-1">
                <div className="relative">
                  <label htmlFor="package-date" className="sr-only">
                    {t.bookingSidebar.selectBookingDate}
                  </label>
                  <input
                    id="package-date"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#1A3419]/15 bg-[#F8F8EF]/70 pr-3 pl-9 text-xs font-medium text-[#1A3419] focus:border-[#267D32] focus:outline-none"
                  />
                  <FiCalendar
                    size={14}
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#267D32]"
                  />
                </div>

                <div>
                  <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#1A3419]/65 uppercase">
                    {t.bookingSidebar.selectTime}
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = selectedTime === slot
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`h-8 rounded-full text-xs font-medium transition-colors ${
                            active
                              ? 'bg-[#1A3419] text-white'
                              : 'border border-[#1A3419]/12 bg-[#F8F8EF] text-[#1A3419]/80 hover:border-[#267D32]'
                          }`}
                        >
                          {slot}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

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
