'use client'

import { useId } from 'react'
import type { LocalizedTextFields } from '@/models/common/api'

interface LocalizedInputsProps {
  label: string
  value: LocalizedTextFields
  onChange: (next: LocalizedTextFields) => void
  multiline?: boolean
  requiredEn?: boolean
  placeholder?: string
}

const LOCALES: ReadonlyArray<{
  key: keyof LocalizedTextFields
  code: string
  name: string
}> = [
  { key: 'en', code: 'EN', name: 'English' },
  { key: 'fr', code: 'FR', name: 'French' },
  { key: 'ru', code: 'RU', name: 'Russian' },
  { key: 'ro', code: 'RO', name: 'Romanian' },
  { key: 'pl', code: 'PL', name: 'Polish' },
]

export function LocalizedInputs({
  label,
  value,
  onChange,
  multiline = false,
  requiredEn = false,
  placeholder,
}: LocalizedInputsProps) {
  const baseId = useId()

  const handleFieldChange = (
    locale: keyof LocalizedTextFields,
    text: string
  ) => {
    onChange({
      ...value,
      [locale]: text,
    })
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
          {label}
          {requiredEn ? ' *' : ''}
        </span>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-[#1A3419]/10 bg-[#F8F8EF]/70 p-3">
        {LOCALES.map((loc) => {
          const inputId = `${baseId}-${loc.key}`
          const isRequired = requiredEn && loc.key === 'en'
          const fieldPlaceholder =
            placeholder ?? `Enter ${label.toLowerCase()} (${loc.name})`

          return (
            <div key={loc.key} className="flex flex-col gap-1.5">
              <label
                htmlFor={inputId}
                className="flex items-center gap-2 text-xs font-medium text-[#1A3419]/80"
              >
                <span className="inline-flex rounded-md bg-[#E5F2C5] px-2 py-0.5 text-[10.5px] font-semibold tracking-wider text-[#1A3419] uppercase">
                  {loc.code}
                </span>
                <span>{loc.name}</span>
                {isRequired && <span className="text-[#267D32]">*</span>}
              </label>

              {multiline ? (
                <textarea
                  id={inputId}
                  rows={3}
                  value={value[loc.key] ?? ''}
                  onChange={(event) =>
                    handleFieldChange(loc.key, event.target.value)
                  }
                  placeholder={fieldPlaceholder}
                  className="w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 py-2.5 text-sm text-[#1A3419] placeholder:text-[#1A3419]/35 focus:border-[#267D32] focus:outline-none"
                />
              ) : (
                <input
                  id={inputId}
                  type="text"
                  value={value[loc.key] ?? ''}
                  onChange={(event) =>
                    handleFieldChange(loc.key, event.target.value)
                  }
                  placeholder={fieldPlaceholder}
                  className="h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm text-[#1A3419] placeholder:text-[#1A3419]/35 focus:border-[#267D32] focus:outline-none"
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
