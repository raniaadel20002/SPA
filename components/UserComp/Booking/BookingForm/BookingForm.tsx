'use client'

import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import {
  formatBookingTimeDisplay,
  getTodayBookingDate,
  hasResolvedBookingEntityTypes,
  isPastBookingDate,
  normalizeBookingTime,
  resolveBookingEntityType,
  useCreateBooking,
  useTodayBookingDate,
  type Booking,
  type BookingEntityKind,
  type CreateBookingItemDto,
} from '@/features/bookings'
import { getTranslations } from '@/shared/i18n'
import {
  BOOKING_INPUT_CLASS_NAME,
  BOOKING_LABEL_CLASS_NAME,
  BookingTextField,
} from './BookingTextField'

export interface BookingSubmissionItem {
  kind: BookingEntityKind
  entityId: number
  totalPersons: number
  timeFrom?: string
}

interface BookingFormProps {
  items: ReadonlyArray<BookingSubmissionItem>
  local?: string
  defaultBookingDate?: string
  defaultBookingTime?: string
  onSuccess: (booking: Booking) => void
  className?: string
  heading?: string
}

export function BookingForm({
  items,
  local = 'en',
  defaultBookingDate = '',
  defaultBookingTime = '',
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
  const [bookingTime, setBookingTime] = useState(
    () =>
      formatBookingTimeDisplay(defaultBookingTime || items[0]?.timeFrom) ||
      '18:00'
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
        timeFrom: normalizeBookingTime(
          items.length === 1 ? bookingTime : item.timeFrom ?? bookingTime
        ),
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
        <p className="mt-3 text-xs text-[#1A3419]/75">
          {t.bookingCheckout.entityTypePendingNotice}
        </p>
      )}

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <BookingTextField
          id="booking-first-name"
          label={t.bookingCheckout.firstNameLabel}
          value={firstName}
          placeholder={t.bookingCheckout.firstNamePlaceholder}
          onChange={setFirstName}
        />
        <BookingTextField
          id="booking-last-name"
          label={t.bookingCheckout.lastNameLabel}
          value={lastName}
          placeholder={t.bookingCheckout.lastNamePlaceholder}
          onChange={setLastName}
        />
        <BookingTextField
          id="booking-email"
          label={t.bookingCheckout.emailLabel}
          type="email"
          value={email}
          placeholder={t.bookingCheckout.emailPlaceholder}
          onChange={setEmail}
        />
        <BookingTextField
          id="booking-phone"
          label={t.bookingCheckout.phoneLabel}
          type="tel"
          value={phone}
          placeholder={t.bookingCheckout.phonePlaceholder}
          onChange={setPhone}
        />
        <BookingTextField
          id="booking-nationality"
          label={t.bookingCheckout.nationalityLabel}
          value={nationality}
          placeholder={t.bookingCheckout.nationalityPlaceholder}
          onChange={setNationality}
        />

        <div>
          <label htmlFor="booking-date" className={BOOKING_LABEL_CLASS_NAME}>
            {t.bookingCheckout.bookingDateLabel}
          </label>
          <input
            id="booking-date"
            type="date"
            required
            min={minBookingDate || undefined}
            aria-invalid={hasPastDate}
            value={bookingDate}
            onChange={(e) => {
              const nextDate = e.target.value
              setBookingDate(nextDate)
              if (
                isPastBookingDate(
                  nextDate,
                  minBookingDate || getTodayBookingDate()
                )
              ) {
                toast.error(t.bookingCheckout.validationPastDate, {
                  id: 'booking-past-date',
                  position: 'top-center',
                })
              }
            }}
            className={BOOKING_INPUT_CLASS_NAME}
          />
          {hasPastDate && (
            <p className="mt-1 text-xs font-medium text-red-700">
              {t.bookingCheckout.validationPastDate}
            </p>
          )}
        </div>

        <BookingTextField
          id="booking-hotel-name"
          label={t.bookingCheckout.hotelNameLabel}
          value={hotelName}
          placeholder={t.bookingCheckout.hotelNamePlaceholder}
          onChange={setHotelName}
        />
        <BookingTextField
          id="booking-room-no"
          label={t.bookingCheckout.roomNoLabel}
          value={roomNo}
          placeholder={t.bookingCheckout.roomNoPlaceholder}
          onChange={setRoomNo}
        />
        <div>
          <label htmlFor="booking-time" className={BOOKING_LABEL_CLASS_NAME}>
            {t.bookingCheckout.bookingTimeLabel}
          </label>
          <input
            id="booking-time"
            type="time"
            required
            value={bookingTime}
            onChange={(e) => setBookingTime(e.target.value)}
            className={BOOKING_INPUT_CLASS_NAME}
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
