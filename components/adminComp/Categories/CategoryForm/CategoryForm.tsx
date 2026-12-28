'use client'

import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import {
  categoriesService,
  categoryKeys,
  useCreateCategory,
  useUpdateCategory,
  type Category,
} from '@/features/categories'
import { useMultiLocaleEntity } from '@/features/common/hooks/useMultiLocaleEntity'
import type { LocalizedTextFields } from '@/models/common/api'

interface CategoryFormProps {
  open: boolean
  category: Category | null
  locale?: string
  onClose: () => void
}

interface CategoryFormBodyProps {
  category: Category | null
  initialName: LocalizedTextFields
  onClose: () => void
}

function CategoryFormBody({
  category,
  initialName,
  onClose,
}: CategoryFormBodyProps) {
  const isEdit = Boolean(category)
  const [name, setName] = useState<LocalizedTextFields>(initialName)

  const createMutation = useCreateCategory()
  const updateMutation = useUpdateCategory()
  const isPending = createMutation.isPending || updateMutation.isPending

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isEdit && category) {
      updateMutation.mutate(
        { id: category.id, name },
        {
          onSuccess: () => {
            toast.success('Category updated', { position: 'top-center' })
            onClose()
          },
        }
      )
      return
    }

    createMutation.mutate(
      { name },
      {
        onSuccess: () => {
          toast.success('Category created', { position: 'top-center' })
          onClose()
        },
      }
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <LocalizedInputs
        label="Category Name"
        value={name}
        onChange={setName}
        requiredEn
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

export function CategoryForm({
  open,
  category,
  locale = 'en',
  onClose,
}: CategoryFormProps) {
  const isEdit = Boolean(category)
  const categoryId = category?.id ?? 0

  const { en, de, fr, isLoading } = useMultiLocaleEntity({
    enabled: open && isEdit && categoryId > 0,
    getQueryKey: (loc) => categoryKeys.detail(categoryId, loc),
    fetchByLocale: (loc) =>
      categoriesService.getById({ id: categoryId, acceptLanguage: loc }),
  })

  const effectiveCategory = en ?? category
  const initialName: LocalizedTextFields = isEdit
    ? {
        en: en?.name ?? (locale === 'en' ? category?.name : '') ?? '',
        de: de?.name ?? (locale === 'de' ? category?.name : undefined),
        fr: fr?.name ?? (locale === 'fr' ? category?.name : undefined),
      }
    : {}

  return (
    <AdminDrawer
      open={open}
      title={isEdit ? 'Edit Category' : 'Add Category'}
      onClose={onClose}
    >
      {isLoading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-xs font-medium text-[#1A3419]/70">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#267D32] border-t-transparent" />
          <span>Loading category details...</span>
        </div>
      ) : (
        <CategoryFormBody
          key={effectiveCategory?.id ?? 'new'}
          category={effectiveCategory}
          initialName={initialName}
          onClose={onClose}
        />
      )}
    </AdminDrawer>
  )
}
