'use client'

import Image from 'next/image'
import {
  matchProgramIconOption,
  PROGRAM_ICON_OPTIONS,
} from '@/shared/constants/programIcons'

interface ProgramIconPickerProps {
  value: string
  onChange: (value: string) => void
}

export function ProgramIconPicker({
  value,
  onChange,
}: ProgramIconPickerProps) {
  const selectedOption = matchProgramIconOption(value)

  return (
    <div>
      <div className="flex items-center justify-between">
        <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
          Icon
        </label>
        {value.trim() && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-[11px] font-semibold text-[#267D32] hover:underline"
          >
            Clear
          </button>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label="Program icon"
        className="mt-2 grid grid-cols-3 gap-2.5 sm:grid-cols-4"
      >
        {PROGRAM_ICON_OPTIONS.map((option) => {
          const isSelected = selectedOption?.id === option.id

          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onChange(isSelected ? '' : option.src)}
              className={`flex flex-col items-center justify-center rounded-xl border px-2.5 py-3 text-center transition-colors ${
                isSelected
                  ? 'border-[#267D32] bg-[#E5F2C5]/65 text-[#1A3419] ring-1 ring-[#267D32]'
                  : 'border-[#1A3419]/15 bg-white text-[#1A3419]/80 hover:border-[#267D32]/60 hover:bg-[#F8F8EF]'
              }`}
            >
              <Image
                src={option.src}
                alt={option.label}
                width={24}
                height={24}
                className="h-6 w-6 object-contain"
              />
              <span className="mt-1.5 text-xs font-medium leading-tight">
                {option.label}
              </span>
            </button>
          )
        })}
      </div>

      {value.trim() && !selectedOption && (
        <p className="mt-1.5 text-xs text-[#1A3419]/65">
          Current custom value: {value}
        </p>
      )}
    </div>
  )
}
