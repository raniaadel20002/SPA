'use client'

export const BOOKING_INPUT_CLASS_NAME =
  'mt-1.5 h-11 w-full rounded-xl border border-[#1A3419]/15 bg-[#F8F8EF]/70 px-3.5 text-sm text-[#1A3419] placeholder:text-[#1A3419]/40 focus:border-[#267D32] focus:bg-white focus:outline-none'

export const BOOKING_LABEL_CLASS_NAME =
  'block text-xs font-semibold text-[#1A3419]'

interface BookingTextFieldProps {
  id: string
  label: string
  type?: 'text' | 'email' | 'tel'
  value: string
  placeholder: string
  onChange: (value: string) => void
}

export function BookingTextField({
  id,
  label,
  type = 'text',
  value,
  placeholder,
  onChange,
}: BookingTextFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={BOOKING_LABEL_CLASS_NAME}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={BOOKING_INPUT_CLASS_NAME}
      />
    </div>
  )
}
