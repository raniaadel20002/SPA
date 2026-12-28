'use client'

import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import { useCategories } from '@/features/categories'
import {
  useCreateProgram,
  useUpdateProgram,
  type Program,
} from '@/features/programs'
import type { LocalizedTextFields } from '@/models/common/api'
import {
  formatDisplayOrderOrdinal,
  parseDisplayOrderInput,
} from '@/shared/utils/displayOrder'
import { ProgramIconPicker } from './ProgramIconPicker'
import {
  linesToLocalizedList,
  ProgramListInputs,
} from './ProgramListInputs'

interface ProgramFormBodyProps {
  program: Program | null
  locale: string
  nextDisplayOrder: number
  initialName: LocalizedTextFields
  initialDescription: LocalizedTextFields
  deProgram?: Program
  frProgram?: Program
  onClose: () => void
}

export function ProgramFormBody({
  program,
  locale,
  nextDisplayOrder,
  initialName,
  initialDescription,
  deProgram,
  frProgram,
  onClose,
}: ProgramFormBodyProps) {
  const isEdit = Boolean(program)
  const { data: categoriesData } = useCategories({
    pageNumber: 1,
    pageSize: 50,
    acceptLanguage: locale,
  })
  const categories = categoriesData?.data ?? []

  const [name, setName] = useState<LocalizedTextFields>(initialName)
  const [description, setDescription] =
    useState<LocalizedTextFields>(initialDescription)
  const [icon, setIcon] = useState(program?.icon ?? '')
  const [timeFrom, setTimeFrom] = useState(program?.timeFrom ?? '10:00:00')
  const [price, setPrice] = useState(String(program?.price ?? 0))
  const [duration, setDuration] = useState(
    program?.durationValueMinutes ?? '60'
  )
  const [displayOrder, setDisplayOrder] = useState(
    String(program?.displayOrder ?? nextDisplayOrder)
  )
  const [categoryId, setCategoryId] = useState(
    program?.categoryId ? String(program.categoryId) : ''
  )
  const [highlightsText, setHighlightsText] = useState(
    (program?.highlights ?? []).join('\n')
  )
  const [includesText, setIncludesText] = useState(
    (program?.includes ?? []).join('\n')
  )
  const [excludesText, setExcludesText] = useState(
    (program?.excludes ?? []).join('\n')
  )

  const resolvedCategoryId = categoryId || String(categories[0]?.id ?? '')

  const createMutation = useCreateProgram()
  const updateMutation = useUpdateProgram()
  const isPending = createMutation.isPending || updateMutation.isPending

  const normalizeTimeFrom = (raw: string): string => {
    const trimmed = raw.trim()
    if (/^\d{2}:\d{2}$/.test(trimmed)) return `${trimmed}:00`
    return trimmed
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const parsedOrder = parseDisplayOrderInput(displayOrder)
    if (parsedOrder === null) {
      toast.error('Display order must be a whole number (0 or higher).', {
        position: 'top-center',
      })
      return
    }

    const payload = {
      name,
      description,
      icon: icon.trim(),
      timeFrom: normalizeTimeFrom(timeFrom),
      price: Number(price) || 0,
      durationValueMinutes: duration.trim(),
      categoryId: Number(resolvedCategoryId) || (categories[0]?.id ?? 0),
      displayOrder: parsedOrder,
      highlights: linesToLocalizedList(
        highlightsText,
        program?.highlights,
        deProgram?.highlights,
        frProgram?.highlights
      ),
      includes: linesToLocalizedList(
        includesText,
        program?.includes,
        deProgram?.includes,
        frProgram?.includes
      ),
      excludes: linesToLocalizedList(
        excludesText,
        program?.excludes,
        deProgram?.excludes,
        frProgram?.excludes
      ),
    }

    if (isEdit && program) {
      updateMutation.mutate(
        { id: program.id, ...payload },
        {
          onSuccess: () => {
            toast.success('Program updated', { position: 'top-center' })
            onClose()
          },
        }
      )
      return
    }

    createMutation.mutate(payload, {
      onSuccess: () => {
        toast.success('Program created', { position: 'top-center' })
        onClose()
      },
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <LocalizedInputs label="Name" value={name} onChange={setName} requiredEn />
      <LocalizedInputs
        label="Description"
        value={description}
        onChange={setDescription}
        multiline
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
            Category *
          </label>
          <select
            required
            value={resolvedCategoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3 text-sm focus:border-[#267D32] focus:outline-none"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
            Price *
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
            Time From
          </label>
          <input
            type="text"
            value={timeFrom}
            onChange={(e) => setTimeFrom(e.target.value)}
            placeholder="10:00:00"
            className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
            Duration (minutes)
          </label>
          <input
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="60"
            className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
            Display Order * (
            {formatDisplayOrderOrdinal(parseDisplayOrderInput(displayOrder))})
          </label>
          <input
            type="number"
            min={0}
            step={1}
            required
            value={displayOrder}
            onChange={(e) => setDisplayOrder(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
          />
        </div>
      </div>
      <p className="text-xs text-[#1A3419]/65">
        Lower numbers appear first on the website (1 = 1st, 2 = 2nd, 3 = 3rd).
      </p>

      <ProgramIconPicker value={icon} onChange={setIcon} />

      <ProgramListInputs
        highlights={highlightsText}
        includes={includesText}
        excludes={excludesText}
        onHighlightsChange={setHighlightsText}
        onIncludesChange={setIncludesText}
        onExcludesChange={setExcludesText}
      />

      <div className="flex items-center justify-end gap-3 border-t border-[#1A3419]/10 pt-5">
        <button
          type="button"
          onClick={onClose}
          className="h-10 rounded-full border border-[#1A3419]/20 bg-white px-5 text-xs font-semibold text-[#1A3419]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="h-10 rounded-full bg-[#267D32] px-6 text-xs font-semibold text-white hover:bg-[#1A3419] disabled:opacity-60"
        >
          {isPending ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  )
}
