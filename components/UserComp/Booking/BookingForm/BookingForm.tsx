'use client'

import { useState, type FormEvent } from 'react'
import { FiAlertCircle } from 'react-icons/fi'
import { toast } from 'sonner'
import {
  getTodayBookingDate,
  hasResolvedBookingEntityTypes,
  isPastBookingDate,
  resolveBookingEntityType,
  useCreateBooking,
  useTodayBookingDate,
  type Booking,
  type BookingEntityKind,
  type CreateBookingItemDto,
} from '@/features/bookings'
import { getTranslations } from '@/shared/i18n'

export interface BookingSubmissionItem {
  kind: BookingEntityKind
  entityId: number
  totalPersons: number
}

interface BookingFormProps {
  items: ReadonlyArray<BookingSubmissionItem>
  local?: string
  defaultBookingDate?: string
  onSuccess: (booking: Booking) => void
  className?: string
  heading?: string
}

const INPUT_CLASS_NAME =
  'mt-1.5 h-11 w-full rounded-xl border border-[#1A3419]/15 bg-[#F8F8EF]/70 px-3.5 text-sm text-[#1A3419] placeholder:text-[#1A3419]/40 focus:border-[#267D32] focus:bg-white focus:outline-none'

const LABEL_CLASS_NAME = 'block text-xs font-semibold text-[#1A3419]'

export function BookingForm({
  items,
  local = 'en',
  defaultBookingDate = '',
  onSuccess,
  className = '',
  heading,
}: BookingFormProps) {
  const t = getTranslations(local)
  const createBookingMutation = useCreateBooking()
  const minBookingDate = useTodayBookingDate()

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [nationality, setNationality] = useState('')
  const [bookingDate, setBookingDate] = useState(() =>
    isPastBookingDate(defaultBookingDate) ? '' : defaultBookingDate
  )
  const [hotelName, setHotelName] = useState('')
  const [roomNo, setRoomNo] = useState('')

  const hasPastDate =
    Boolean(minBookingDate) && isPastBookingDate(bookingDate, minBookingDate)

  const entityTypesResolved =
    items.length > 0 &&
    hasResolvedBookingEntityTypes(items.map((item) => item.kind))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !nationality.trim() ||
      !bookingDate.trim() ||
      !hotelName.trim() ||
      !roomNo.trim()
    ) {
      toast.error(t.bookingCheckout.validationRequired, {
        position: 'top-center',
      })
      return
    }

    const effectiveToday = minBookingDate || getTodayBookingDate()
    if (isPastBookingDate(bookingDate, effectiveToday)) {
      toast.error(t.bookingCheckout.validationPastDate, {
        id: 'booking-past-date',
        position: 'top-center',
      })
      return
    }

    const bookingItems: CreateBookingItemDto[] = []
    for (const item of items) {
      const entityType = resolveBookingEntityType(item.kind)
      if (entityType === null) {
        toast.error(t.bookingCheckout.entityTypePendingError, {
          position: 'top-center',
        })
        return
      }

      bookingItems.push({
        entityType,
        entityId: item.entityId,
        totalPersons: Math.max(1, item.totalPersons),
      })
    }

    createBookingMutation.mutate(
      {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        nationality: nationality.trim(),
        bookingDate: bookingDate.trim(),
        hotelName: hotelName.trim(),
        roomNo: roomNo.trim(),
        bookingItems,
      },
      {
        onSuccess: (response) => {
          onSuccess(response.data)
        },
      }
    )
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <h2 className="font-serif text-[28px] leading-[1.15] font-normal text-[#1A3419] sm:text-[34px]">
        {heading ?? t.bookingCheckout.reservationDetails}
      </h2>

      {!entityTypesResolved && items.length > 0 && (
        <div
          role="status"
          className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900"
        >
          <FiAlertCircle size={16} className="mt-0.5 shrink-0" />
          <span>{t.bookingCheckout.entityTypePendingNotice}</span>
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-first-name" className={LABEL_CLASS_NAME}>
            {t.bookingCheckout.firstNameLabel}
          </label>
          <input
            id="booking-first-name"
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder={t.bookingCheckout.firstNamePlaceholder}
            className={INPUT_CLASS_NAME}
          />
        </div>

        <div>
          <label htmlFor="booking-last-name" className={LABEL_CLASS_NAME}>
            {t.bookingCheckout.lastNameLabel}
          </label>
          <input
            id="booking-last-name"
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder={t.bookingCheckout.lastNamePlaceholder}
            className={INPUT_CLASS_NAME}
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-email" className={LABEL_CLASS_NAME}>
            {t.bookingCheckout.emailLabel}
          </label>
          <input
            id="booking-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.bookingCheckout.emailPlaceholder}
            className={INPUT_CLASS_NAME}
          />
        </div>

        <div>
          <label htmlFor="booking-phone" className={LABEL_CLASS_NAME}>
            {t.bookingCheckout.phoneLabel}
          </label>
          <input
            id="booking-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.bookingCheckout.phonePlaceholder}
            className={INPUT_CLASS_NAME}
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-nationality" className={LABEL_CLASS_NAME}>
            {t.bookingCheckout.nationalityLabel}
          </label>
          <input
            id="booking-nationality"
            type="text"
            required
            value={nationality}
            onChange={(e) => setNationality(e.target.value)}
            placeholder={t.bookingCheckout.nationalityPlaceholder}
            className={INPUT_CLASS_NAME}
          />
        </div>

        <div>
          <label htmlFor="booking-date" className={LABEL_CLASS_NAME}>
            {t.bookingCheckout.bookingDateLabel}
          </label>
          <input
            id="booking-date"
            type="date"
            required
            min={minBookingDate || undefined}
            aria-invalid={hasPastDate}
            value={bookingDate}
            onChange={(e) => setBookingDate(e.target.value)}
            className={INPUT_CLASS_NAME}
          />
          {hasPastDate && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-700">
              {t.bookingCheckout.validationPastDate}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-hotel-name" className={LABEL_CLASS_NAME}>
            {t.bookingCheckout.hotelNameLabel}
          </label>
          <input
            id="booking-hotel-name"
            type="text"
            required
            value={hotelName}
            onChange={(e) => setHotelName(e.target.value)}
            placeholder={t.bookingCheckout.hotelNamePlaceholder}
            className={INPUT_CLASS_NAME}
          />
        </div>

        <div>
          <label htmlFor="booking-room-no" className={LABEL_CLASS_NAME}>
            {t.bookingCheckout.roomNoLabel}
          </label>
          <input
            id="booking-room-no"
            type="text"
            required
            value={roomNo}
            onChange={(e) => setRoomNo(e.target.value)}
            placeholder={t.bookingCheckout.roomNoPlaceholder}
            className={INPUT_CLASS_NAME}
          />
        </div>
      </div>

      <p className="mt-5 text-center text-xs text-[#1A3419]/60">
        {t.bookingCheckout.termsNotice}
      </p>

      <button
        type="submit"
        disabled={createBookingMutation.isPending || items.length === 0}
        className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-full bg-[linear-gradient(180deg,#267D32_0%,#1A3419_100%)] px-7 text-xs font-bold tracking-[0.08em] text-white uppercase shadow-[0_6px_16px_rgba(26,52,25,0.18)] transition-opacity hover:opacity-95 disabled:opacity-55"
      >
        {createBookingMutation.isPending
          ? t.bookingCheckout.submittingButton
          : t.bookingCheckout.confirmButton}
      </button>
    </form>
  )
}
