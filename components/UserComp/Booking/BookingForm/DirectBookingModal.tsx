'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import {
  formatBookingTimeDisplay,
  type Booking,
  type BookingEntityKind,
} from '@/features/bookings'
import { getTranslations } from '@/shared/i18n'
import { BookingForm } from './BookingForm'

interface DirectBookingModalProps {
  open: boolean
  local: string
  entityKind: BookingEntityKind
  entityId: number
  title: string
  guests: number
  unitPrice: number
  currency: string
  defaultBookingDate?: string
  defaultBookingTime?: string
  onClose: () => void
  onSuccess: (booking: Booking) => void
}

export function DirectBookingModal({
  open,
  local,
  entityKind,
  entityId,
  title,
  guests,
  unitPrice,
  currency,
  defaultBookingDate,
  defaultBookingTime,
  onClose,
  onSuccess,
}: DirectBookingModalProps) {
  const t = getTranslations(local)
  const totalPrice = unitPrice * guests
  const formattedTime = formatBookingTimeDisplay(defaultBookingTime)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#1A3419]/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="direct-booking-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative my-8 w-full max-w-[640px] rounded-[24px] border border-[#1A3419]/12 bg-white p-6 shadow-[0_24px_56px_rgba(26,52,25,0.22)] sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.bookingCheckout.closeModalAria}
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1A3419]/75 transition-colors hover:bg-[#F8F8EF] hover:text-[#1A3419]"
            >
              <FiX size={20} strokeWidth={2} />
            </button>

            <div
              id="direct-booking-title"
              className="mb-5 rounded-2xl bg-[#E5F2C5]/60 p-4 pr-12"
            >
              <p className="font-serif text-xl font-semibold text-[#1A3419]">
                {title}
              </p>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#1A3419]/80">
                <span>
                  {guests}{' '}
                  {guests === 1
                    ? t.bookingCart.guestSingular
                    : t.bookingCart.guestsPlural}{' '}
                  × {currency}
                  {unitPrice}
                  {formattedTime ? ` · ${formattedTime}` : ''}
                </span>
                <span className="text-base font-bold text-[#1A3419]">
                  {t.bookingCheckout.total}: {currency}
                  {totalPrice}
                </span>
              </div>
            </div>

            <BookingForm
              items={[
                {
                  kind: entityKind,
                  entityId,
                  totalPersons: guests,
                  timeFrom: defaultBookingTime,
                },
              ]}
              local={local}
              defaultBookingDate={defaultBookingDate}
              defaultBookingTime={defaultBookingTime}
              heading={t.bookingCheckout.modalTitle}
              onSuccess={onSuccess}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
