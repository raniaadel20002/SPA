'use client'

import Link from 'next/link'
import { useState } from 'react'
import { FiArrowRight, FiCalendar, FiCheck, FiMinus, FiPlus } from 'react-icons/fi'
import { useWebsiteSettings } from '@/features/settings'

interface PackageBookingSidebarProps {
  packageName: string
  currency: string
  price: number
  priceAfterDiscount: number
  local: string
}

const TIME_SLOTS = [
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
] as const

export function PackageBookingSidebar({
  packageName,
  currency,
  price,
  priceAfterDiscount,
  local,
}: PackageBookingSidebarProps) {
  const { getSetting } = useWebsiteSettings()
  const whatsappNumber = getSetting('whatsapp_number', '+20 123 4567 890')

  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState<string>('18:00')
  const [guests, setGuests] = useState(1)

  const hasDiscount = price > priceAfterDiscount && priceAfterDiscount > 0
  const unitPrice = priceAfterDiscount > 0 ? priceAfterDiscount : price
  const totalPrice = unitPrice * guests

  const handleReserveClick = () => {
    const cleanPhone = whatsappNumber.replace(/\D/g, '')
    const dateLabel = selectedDate || 'Flexible date'
    const text = encodeURIComponent(
      `Hello! I would like to reserve "${packageName}" for ${guests} guest(s) on ${dateLabel} at ${selectedTime}. Total: ${currency}${totalPrice}.`
    )
    window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank', 'noopener')
  }

  return (
    <aside className="rounded-[24px] border border-[#1A3419]/12 bg-white p-6 shadow-[0_14px_34px_rgba(26,52,25,0.08)] lg:sticky lg:top-28">
      <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#1A3419]/55 uppercase">
        FROM
      </p>
      <div className="mt-1 flex items-baseline gap-2.5">
        <span className="font-serif text-[40px] leading-none font-semibold text-[#1A3419]">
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
      <p className="mt-1 text-xs text-[#1A3419]/60">per person</p>

      <div className="mt-5">
        <label
          htmlFor="package-date"
          className="block text-[10.5px] font-semibold tracking-[0.14em] text-[#1A3419]/65 uppercase"
        >
          SELECT DATE
        </label>
        <div className="relative mt-2">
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
      </div>

      <div className="mt-5">
        <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#1A3419]/65 uppercase">
          SELECT TIME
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

      <div className="mt-5 flex items-center justify-between border-t border-b border-[#1A3419]/10 py-3.5">
        <span className="text-[10.5px] font-semibold tracking-[0.14em] text-[#1A3419]/65 uppercase">
          GUESTS
        </span>
        <div className="inline-flex items-center gap-3 rounded-full border border-[#1A3419]/15 bg-[#F8F8EF] px-2 py-1">
          <button
            type="button"
            onClick={() => setGuests((g) => Math.max(1, g - 1))}
            aria-label="Decrease guests"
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
            aria-label="Increase guests"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#1A3419] hover:bg-[#E5F2C5]"
          >
            <FiPlus size={12} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-[#1A3419]/70">
          Total ({guests} × {currency}
          {unitPrice})
        </span>
        <span className="font-serif text-2xl font-semibold text-[#1A3419]">
          {currency}
          {totalPrice}
        </span>
      </div>

      <button
        type="button"
        onClick={handleReserveClick}
        className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#BDE64A] px-5 text-xs font-bold tracking-wide text-[#1A3419] uppercase transition-colors hover:bg-[#a9d935]"
      >
        <span>RESERVE NOW, PAY WHEN YOU ARRIVE</span>
        <FiArrowRight size={14} />
      </button>

      <div className="mt-4 space-y-2 rounded-2xl bg-[#E5F2C5]/75 p-3.5 text-xs text-[#1A3419]">
        {[
          'Free hotel pickup in Hurghada',
          'No upfront payment, cash in EUR or EGP',
          'Free cancellation up to 24h',
        ].map((item) => (
          <div key={item} className="flex items-center gap-2">
            <FiCheck size={13} className="shrink-0 text-[#267D32]" />
            <span>{item}</span>
          </div>
        ))}
      </div>

      <p className="mt-3 text-center text-[11px] text-[#1A3419]/60">
        Need help?{' '}
        <Link href={`/${local}/contact`} className="underline hover:text-[#267D32]">
          Contact us
        </Link>{' '}
        · WhatsApp answered in minutes
      </p>
    </aside>
  )
}
