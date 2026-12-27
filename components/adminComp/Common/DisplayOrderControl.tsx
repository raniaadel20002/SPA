'use client'

import { useState, type KeyboardEvent } from 'react'
import { FiCheck, FiRotateCcw } from 'react-icons/fi'
import { toast } from 'sonner'
import {
  formatDisplayOrderOrdinal,
  parseDisplayOrderInput,
} from '@/shared/utils/displayOrder'

interface DisplayOrderControlProps {
  itemLabel: string
  displayOrder: number
  isSaving?: boolean
  disabled?: boolean
  onSave: (nextDisplayOrder: number) => void
}

export function DisplayOrderControl({
  itemLabel,
  displayOrder,
  isSaving = false,
  disabled = false,
  onSave,
}: DisplayOrderControlProps) {
  const initialValue = String(displayOrder ?? 1)
  const [draft, setDraft] = useState(initialValue)

  const parsedDraft = parseDisplayOrderInput(draft)
  const isDirty = draft.trim() !== initialValue
  const isInvalid = parsedDraft === null
  const previewOrdinal = formatDisplayOrderOrdinal(
    isDirty && parsedDraft !== null ? parsedDraft : displayOrder
  )

  const handleCommit = () => {
    if (disabled || isSaving) return
    if (parsedDraft === null) {
      toast.error('Display order must be a whole number (0 or higher).', {
        id: 'display-order-validation',
        position: 'top-center',
      })
      return
    }
    if (parsedDraft === displayOrder) {
      setDraft(initialValue)
      return
    }
    onSave(parsedDraft)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      handleCommit()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setDraft(initialValue)
    }
  }

  return (
    <div className="flex items-center gap-1.5">
      <span
        title={`Position: ${previewOrdinal}`}
        className="inline-flex min-w-[2.6rem] items-center justify-center rounded-full bg-[#E5F2C5]/75 px-2 py-0.5 text-[11px] font-semibold text-[#1A3419]"
      >
        {previewOrdinal}
      </span>

      <input
        type="number"
        min={0}
        step={1}
        disabled={disabled || isSaving}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-label={`Display order for ${itemLabel}`}
        className={`h-8 w-16 rounded-lg border bg-white px-2 text-center text-xs font-medium text-[#1A3419] focus:outline-none disabled:opacity-60 ${
          isDirty && isInvalid
            ? 'border-red-400 focus:border-red-500'
            : isDirty
              ? 'border-[#267D32] focus:border-[#267D32]'
              : 'border-[#1A3419]/15 focus:border-[#267D32]'
        }`}
      />

      <button
        type="button"
        onClick={handleCommit}
        disabled={!isDirty || isInvalid || disabled || isSaving}
        aria-label={`Save display order for ${itemLabel}`}
        title="Save display order"
        className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors disabled:opacity-35 ${
          isDirty && !isInvalid
            ? 'border-[#267D32] bg-[#267D32] text-white hover:bg-[#1A3419]'
            : 'border-[#1A3419]/15 bg-white text-[#1A3419]/60'
        }`}
      >
        <FiCheck size={13} />
      </button>

      {isDirty && !isSaving && (
        <button
          type="button"
          onClick={() => setDraft(initialValue)}
          aria-label={`Reset display order for ${itemLabel}`}
          title="Reset"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 bg-white text-[#1A3419]/70 hover:border-[#1A3419]/35 hover:text-[#1A3419]"
        >
          <FiRotateCcw size={12} />
        </button>
      )}
    </div>
  )
}
