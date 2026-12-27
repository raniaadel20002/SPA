'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { FiCalendar } from 'react-icons/fi'

const TIME_SLOTS = [
  '10:00', '11:00', '12:00', '13:00', '14:00', '15:00',
  '16:00', '17:00', '18:00', '19:00', '20:00', '21:00',
] as const

interface SidebarDateTimePickerProps {
  open: boolean
  onToggleOpen: () => void
  selectedDate: string
  minBookingDate: string
  hasPastDate: boolean
  pastDateErrorText: string
  selectedTime: string
  onDateChange: (value: string) => void
  onTimeChange: (value: string) => void
  selectDateLabel: string
  pickADateLabel: string
  selectBookingDateLabel: string
  selectTimeLabel: string
}

export function SidebarDateTimePicker({
  open,
  onToggleOpen,
  selectedDate,
  minBookingDate,
  hasPastDate,
  pastDateErrorText,
  selectedTime,
  onDateChange,
  onTimeChange,
  selectDateLabel,
  pickADateLabel,
  selectBookingDateLabel,
  selectTimeLabel,
}: SidebarDateTimePickerProps) {
  return (
    <div className="mt-5">
      <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#1A3419]/65 uppercase">
        {selectDateLabel}
      </p>

      <div className="mt-2">
        <button
          type="button"
          onClick={onToggleOpen}
          aria-expanded={open}
          className="inline-flex h-9 items-center gap-2 rounded-full border border-[#1A3419]/15 bg-[#F8F8EF] px-4 text-xs font-semibold text-[#1A3419] transition-colors hover:border-[#267D32] hover:bg-[#E5F2C5]/40"
        >
          <span>
            {selectedDate ? `${selectedDate} · ${selectedTime}` : pickADateLabel}
          </span>
          <FiCalendar size={14} className="text-[#1A3419]" />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-4 pt-1">
              <div>
                <div className="relative">
                  <label htmlFor="package-date" className="sr-only">
                    {selectBookingDateLabel}
                  </label>
                  <input
                    id="package-date"
                    type="date"
                    min={minBookingDate || undefined}
                    aria-invalid={hasPastDate}
                    value={selectedDate}
                    onChange={(e) => onDateChange(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#1A3419]/15 bg-[#F8F8EF]/70 pr-3 pl-9 text-xs font-medium text-[#1A3419] focus:border-[#267D32] focus:outline-none"
                  />
                  <FiCalendar
                    size={14}
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#267D32]"
                  />
                </div>
                {hasPastDate && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {pastDateErrorText}
                  </p>
                )}
              </div>

              <div>
                <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#1A3419]/65 uppercase">
                  {selectTimeLabel}
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => onTimeChange(slot)}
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
  )
}
