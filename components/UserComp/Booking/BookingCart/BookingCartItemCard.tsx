'use client'

import Image from 'next/image'
import { useState } from 'react'
import {
  FiCalendar,
  FiClock,
  FiImage,
  FiMinus,
  FiPlus,
  FiTrash2,
  FiUsers,
} from 'react-icons/fi'
import {
  formatBookingTimeDisplay,
  type CartBookingItem,
} from '@/features/bookings'
import { getTranslations } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'

interface BookingCartItemCardProps {
  item: CartBookingItem
  local: string
  onUpdatePersons: (uid: string, totalPersons: number) => void
  onRemove: (uid: string) => void
}

export function BookingCartItemCard({
  item,
  local,
  onUpdatePersons,
  onRemove,
}: BookingCartItemCardProps) {
  const t = getTranslations(local)
  const resolvedImage = resolveMediaUrl(item.imageUrl)
  const [imageFailed, setImageFailed] = useState(false)
  const imageSrc = resolvedImage && !imageFailed ? resolvedImage : null
  const subtotal = item.unitPrice * item.totalPersons
  const formattedTime = formatBookingTimeDisplay(item.selectedTime)
  const badgeText =
    item.categoryLabel?.trim() ||
    (item.kind === 'package'
      ? t.bookingCart.packageBadge
      : t.bookingCart.programBadge)

  return (
    <article className="flex flex-col gap-4 rounded-[22px] border border-[#1A3419]/10 bg-[#F7EFE6] p-4 shadow-[0_8px_24px_rgba(26,52,25,0.05)] sm:flex-row sm:items-stretch sm:justify-between sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex h-44 w-full shrink-0 items-center justify-center overflow-hidden rounded-[16px] bg-[#E5F2C5]/40 text-[#1A3419]/45 sm:h-[136px] sm:w-[190px]">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={item.title}
              fill
              unoptimized={/^https?:\/\//i.test(imageSrc)}
              sizes="(max-width: 640px) 100vw, 190px"
              onError={() => setImageFailed(true)}
              className="object-cover object-center"
            />
          ) : (
            <FiImage size={28} aria-hidden="true" />
          )}
        </div>

        <div className="flex flex-col justify-between py-0.5">
          <div>
            <h2 className="font-serif text-[24px] leading-[1.18] font-semibold text-[#1A3419] sm:text-[26px]">
              {item.title}
            </h2>
            <span className="mt-2 inline-flex rounded-full bg-[#E5F2C5] px-3 py-1 text-[10.5px] font-bold tracking-[0.08em] text-[#1A3419] uppercase">
              {badgeText}
            </span>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#1A3419]/75">
              {item.selectedDate && (
                <span className="inline-flex items-center gap-1.5">
                  <FiCalendar size={13} className="text-[#267D32]" />
                  <span>{item.selectedDate}</span>
                </span>
              )}
              {formattedTime && (
                <span className="inline-flex items-center gap-1.5">
                  <FiClock size={13} className="text-[#267D32]" />
                  <span>{formattedTime}</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <FiUsers size={13} className="text-[#267D32]" />
                <span>
                  {item.totalPersons}{' '}
                  {item.totalPersons === 1
                    ? t.bookingCart.guestSingular
                    : t.bookingCart.guestsPlural}
                </span>
              </span>
            </div>
          </div>

          <div className="mt-3">
            <p className="text-xs text-[#1A3419]/60">
              {item.currency} {item.unitPrice} {t.bookingCart.perPerson}
            </p>
            <p className="mt-0.5 text-[24px] leading-none font-bold text-[#1A3419]">
              {item.currency} {subtotal}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-between">
        <button
          type="button"
          onClick={() => onRemove(item.uid)}
          aria-label={`${t.bookingCart.removeAriaPrefix} ${item.title}`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#1A3419]/15 bg-white text-[#1A3419]/75 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
        >
          <FiTrash2 size={15} aria-hidden="true" />
        </button>

        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1A3419]/15 bg-white px-2 py-1">
          <button
            type="button"
            onClick={() =>
              onUpdatePersons(item.uid, Math.max(1, item.totalPersons - 1))
            }
            aria-label={t.bookingSidebar.decreaseGuests}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F8F8EF] text-[#1A3419] hover:bg-[#E5F2C5]"
          >
            <FiMinus size={12} />
          </button>
          <span className="min-w-4 text-center text-xs font-semibold text-[#1A3419]">
            {item.totalPersons}
          </span>
          <button
            type="button"
            onClick={() => onUpdatePersons(item.uid, item.totalPersons + 1)}
            aria-label={t.bookingSidebar.increaseGuests}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F8F8EF] text-[#1A3419] hover:bg-[#E5F2C5]"
          >
            <FiPlus size={12} />
          </button>
        </div>
      </div>
    </article>
  )
}
