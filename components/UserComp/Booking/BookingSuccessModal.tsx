'use client'

import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { FiX } from 'react-icons/fi'
import { formatBookingTimeDisplay, type Booking } from '@/features/bookings'
import { getTranslations } from '@/shared/i18n'

interface BookingSuccessModalProps {
  open: boolean
  booking: Booking | null
  local?: string
  onClose: () => void
}

export function BookingSuccessModal({
  open,
  booking,
  local = 'en',
  onClose,
}: BookingSuccessModalProps) {
  const t = getTranslations(local)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1A3419]/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-success-heading"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative w-full max-w-[440px] rounded-[24px] bg-white px-6 py-9 text-center shadow-[0_24px_56px_rgba(26,52,25,0.22)] sm:px-9 sm:py-11"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.bookingCheckout.closeSuccessAria}
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1A3419]/75 transition-colors hover:bg-[#F8F8EF] hover:text-[#1A3419]"
            >
              <FiX size={20} strokeWidth={2} />
            </button>

            <Image
              src="/success.gif"
              alt=""
              width={136}
              height={136}
              unoptimized
              className="mx-auto h-28 w-28 object-contain sm:h-32 sm:w-32"
            />

            <h2
              id="booking-success-heading"
              className="mt-4 font-serif text-[26px] leading-[1.2] font-semibold text-[#1A3419] sm:text-[30px]"
            >
              {t.bookingCheckout.successTitle}
            </h2>

            {booking && (
              <div className="mt-5 space-y-1.5 rounded-2xl border border-[#1A3419]/10 bg-[#F8F8EF] px-4 py-3 text-xs text-[#1A3419]/80">
                <div className="flex items-center justify-between">
                  <span>{t.bookingCheckout.successReferenceLabel}</span>
                  <span className="font-semibold text-[#1A3419]">
                    #{booking.id}
                  </span>
                </div>
                {booking.bookingDate && (
                  <div className="flex items-center justify-between">
                    <span>{t.bookingCheckout.successDateLabel}</span>
                    <span className="font-semibold text-[#1A3419]">
                      {booking.bookingDate}
                    </span>
                  </div>
                )}
                {booking.bookingItems?.map((item) => {
                  const formattedTime = formatBookingTimeDisplay(item.timeFrom)
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="truncate">{item.title}</span>
                      <span className="shrink-0 font-semibold text-[#1A3419]">
                        {formattedTime
                          ? `${formattedTime} · ${item.totalPersons}×`
                          : `${item.totalPersons}×`}
                      </span>
                    </div>
                  )
                })}
                {booking.status && (
                  <div className="flex items-center justify-between">
                    <span>Status</span>
                    <span className="font-semibold text-[#1A3419]">
                      {booking.status}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span>{t.bookingCheckout.successTotalLabel}</span>
                  <span className="font-semibold text-[#267D32]">
                    € {booking.totalPrice}
                  </span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="mt-6 inline-flex h-11 min-w-[160px] items-center justify-center rounded-full bg-[#267D32] px-7 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#1A3419]"
            >
              {t.bookingCheckout.successDoneButton}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
