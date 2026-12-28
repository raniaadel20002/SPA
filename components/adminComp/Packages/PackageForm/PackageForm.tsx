'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import { useMultiLocaleEntity } from '@/features/common/hooks/useMultiLocaleEntity'
import {
  packageKeys,
  packagesService,
  useCreatePackage,
  useUpdatePackage,
  type Package,
} from '@/features/packages'
import { usePrograms } from '@/features/programs'
import type { LocalizedTextFields } from '@/models/common/api'
import {
  formatDisplayOrderOrdinal,
  parseDisplayOrderInput,
  sortByDisplayOrder,
} from '@/shared/utils/displayOrder'

interface PackageFormProps {
  open: boolean
  pkg: Package | null
  locale: string
  nextDisplayOrder?: number
  onClose: () => void
}

interface PackageFormBodyProps {
  pkg: Package | null
  locale: string
  nextDisplayOrder: number
  initialName: LocalizedTextFields
  initialDescription: LocalizedTextFields
  onClose: () => void
}

function PackageFormBody({
  pkg,
  locale,
  nextDisplayOrder,
  initialName,
  initialDescription,
  onClose,
}: PackageFormBodyProps) {
  const isEdit = Boolean(pkg)
  const { data: programsData } = usePrograms({
    PageNumber: 1,
    PageSize: 100,
    includeInactive: false,
    acceptLanguage: locale,
  })
  const programs = useMemo(
    () => sortByDisplayOrder(programsData?.data ?? []),
    [programsData?.data]
  )

  const [name, setName] = useState<LocalizedTextFields>(initialName)
  const [description, setDescription] =
    useState<LocalizedTextFields>(initialDescription)
  const [priceAfterDiscount, setPriceAfterDiscount] = useState(
    String(pkg?.priceAfterDiscount ?? 0)
  )
  const [displayOrder, setDisplayOrder] = useState(
    String(pkg?.displayOrder ?? nextDisplayOrder)
  )
  const [selectedProgramIds, setSelectedProgramIds] = useState<number[]>(
    pkg?.programs?.map((p) => p.id) ?? []
  )

  const createMutation = useCreatePackage()
  const updateMutation = useUpdatePackage()
  const isPending = createMutation.isPending || updateMutation.isPending

  const toggleProgram = (id: number) => {
    setSelectedProgramIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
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
      priceAfterDiscount: Number(priceAfterDiscount) || 0,
      displayOrder: parsedOrder,
      programIds: selectedProgramIds,
    }

    if (isEdit && pkg) {
      updateMutation.mutate(
        { id: pkg.id, ...payload },
        {
          onSuccess: () => {
            toast.success('Package updated', { position: 'top-center' })
            onClose()
          },
        }
      )
      return
    }

    createMutation.mutate(payload, {
      onSuccess: () => {
        toast.success('Package created', { position: 'top-center' })
        onClose()
      },
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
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
            Discounted Price *
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            required
            value={priceAfterDiscount}
            onChange={(e) => setPriceAfterDiscount(e.target.value)}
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

      <div>
        <span className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
          Included Programs
        </span>
        <div className="mt-2 max-h-48 space-y-1.5 overflow-y-auto rounded-xl border border-[#1A3419]/12 bg-white p-3">
          {programs.map((program) => (
            <label
              key={program.id}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-[#F8F8EF]"
            >
              <input
                type="checkbox"
                checked={selectedProgramIds.includes(program.id)}
                onChange={() => toggleProgram(program.id)}
                className="accent-[#267D32]"
              />
              <span>{program.name}</span>
            </label>
          ))}
        </div>
      </div>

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

export function PackageForm({
  open,
  pkg,
  locale,
  nextDisplayOrder = 1,
  onClose,
}: PackageFormProps) {
  const isEdit = Boolean(pkg)
  const packageId = pkg?.id ?? 0

  const { en, de, fr, isLoading } = useMultiLocaleEntity({
    enabled: open && isEdit && packageId > 0,
    getQueryKey: (loc) => packageKeys.detail(packageId, loc),
    fetchByLocale: (loc) =>
      packagesService.getById({ id: packageId, acceptLanguage: loc }),
  })

  const effectivePackage = en ?? pkg
  const initialName: LocalizedTextFields = isEdit
    ? {
        en: en?.name ?? (locale === 'en' ? pkg?.name : '') ?? '',
        de: de?.name ?? (locale === 'de' ? pkg?.name : undefined),
        fr: fr?.name ?? (locale === 'fr' ? pkg?.name : undefined),
      }
    : {}
  const initialDescription: LocalizedTextFields = isEdit
    ? {
        en: en?.description ?? (locale === 'en' ? pkg?.description : '') ?? '',
        de: de?.description ?? (locale === 'de' ? pkg?.description : undefined),
        fr: fr?.description ?? (locale === 'fr' ? pkg?.description : undefined),
      }
    : {}

  return (
    <AdminDrawer
      open={open}
      title={isEdit ? 'Edit Package' : 'Add Package'}
      onClose={onClose}
    >
      {isLoading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-xs font-medium text-[#1A3419]/70">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#267D32] border-t-transparent" />
          <span>Loading package details...</span>
        </div>
      ) : (
        <PackageFormBody
          key={effectivePackage?.id ?? 'new'}
          pkg={effectivePackage}
          locale={locale}
          nextDisplayOrder={nextDisplayOrder}
          initialName={initialName}
          initialDescription={initialDescription}
          onClose={onClose}
        />
      )}
    </AdminDrawer>
  )
}
