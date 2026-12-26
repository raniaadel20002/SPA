'use client'

import Image from 'next/image'
import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import { useCategories } from '@/features/categories'
import {
  useCreateProgram,
  useUpdateProgram,
  type Program,
} from '@/features/programs'
import type { LocalizedTextFields } from '@/models/common/api'
import {
  matchProgramIconOption,
  PROGRAM_ICON_OPTIONS,
} from '@/shared/constants/programIcons'
import {
  linesToLocalizedList,
  ProgramListInputs,
} from './ProgramListInputs'

interface ProgramFormProps {
  open: boolean
  program: Program | null
  locale: string
  onClose: () => void
}

export function ProgramForm({
  open,
  program,
  locale,
  onClose,
}: ProgramFormProps) {
  const isEdit = Boolean(program)
  const { data: categoriesData } = useCategories({
    pageNumber: 1,
    pageSize: 50,
    acceptLanguage: locale,
  })
  const categories = categoriesData?.data ?? []

  const [name, setName] = useState<LocalizedTextFields>({
    en: program?.name ?? '',
  })
  const [description, setDescription] = useState<LocalizedTextFields>({
    en: program?.description ?? '',
  })
  const [icon, setIcon] = useState(program?.icon ?? '')
  const [timeFrom, setTimeFrom] = useState(program?.timeFrom ?? '10:00:00')
  const [price, setPrice] = useState(String(program?.price ?? 0))
  const [duration, setDuration] = useState(
    program?.durationValueMinutes ?? '60'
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

    const payload = {
      name,
      description,
      icon: icon.trim(),
      timeFrom: normalizeTimeFrom(timeFrom),
      price: Number(price) || 0,
      durationValueMinutes: duration.trim(),
      categoryId: Number(resolvedCategoryId) || (categories[0]?.id ?? 0),
      highlights: linesToLocalizedList(highlightsText),
      includes: linesToLocalizedList(includesText),
      excludes: linesToLocalizedList(excludesText),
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
    <AdminDrawer
      open={open}
      title={isEdit ? 'Edit Program' : 'Add Program'}
      onClose={onClose}
    >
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
              Icon
            </label>
            {icon.trim() && (
              <button
                type="button"
                onClick={() => setIcon('')}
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
              const selectedOption = matchProgramIconOption(icon)
              const isSelected = selectedOption?.id === option.id

              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setIcon(isSelected ? '' : option.src)}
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

          {icon.trim() && !matchProgramIconOption(icon) && (
            <p className="mt-1.5 text-xs text-[#1A3419]/65">
              Current custom value: {icon}
            </p>
          )}
        </div>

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
    </AdminDrawer>
  )
}
