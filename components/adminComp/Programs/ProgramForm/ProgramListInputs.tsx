'use client'

import type { LocalizedTextFields } from '@/models/common/api'

interface ProgramListInputsProps {
  highlights: string
  includes: string
  excludes: string
  onHighlightsChange: (value: string) => void
  onIncludesChange: (value: string) => void
  onExcludesChange: (value: string) => void
}

export function linesToLocalizedList(
  raw: string,
  enOriginals?: ReadonlyArray<string>,
  deOriginals?: ReadonlyArray<string>,
  frOriginals?: ReadonlyArray<string>
): LocalizedTextFields[] {
  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((en, index) => {
      const matchesOriginalEn =
        !enOriginals || (enOriginals[index] ?? '').trim() === en
      return {
        en,
        ...(matchesOriginalEn && deOriginals?.[index]
          ? { de: deOriginals[index] }
          : {}),
        ...(matchesOriginalEn && frOriginals?.[index]
          ? { fr: frOriginals[index] }
          : {}),
      }
    })
}

export function ProgramListInputs({
  highlights,
  includes,
  excludes,
  onHighlightsChange,
  onIncludesChange,
  onExcludesChange,
}: ProgramListInputsProps) {
  const fields = [
    {
      id: 'program-highlights',
      label: 'Highlights (one per line)',
      placeholder: 'Full body relaxation\nSteam bath session',
      value: highlights,
      onChange: onHighlightsChange,
    },
    {
      id: 'program-includes',
      label: "What's Included (one per line)",
      placeholder: 'Hotel pickup and drop-off\nSingle-use spa kit',
      value: includes,
      onChange: onIncludesChange,
    },
    {
      id: 'program-excludes',
      label: 'Not Included (one per line)',
      placeholder: 'Personal expenses\nOptional gratuities',
      value: excludes,
      onChange: onExcludesChange,
    },
  ] as const

  return (
    <div className="space-y-4">
      {fields.map((field) => (
        <div key={field.id}>
          <label
            htmlFor={field.id}
            className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase"
          >
            {field.label}
          </label>
          <textarea
            id={field.id}
            rows={3}
            value={field.value}
            onChange={(e) => field.onChange(e.target.value)}
            placeholder={field.placeholder}
            className="mt-1.5 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 py-2.5 text-sm text-[#1A3419] placeholder:text-[#1A3419]/35 focus:border-[#267D32] focus:outline-none"
          />
        </div>
      ))}
    </div>
  )
}
