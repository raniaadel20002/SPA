'use client'

import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import {
  useCreateCategory,
  useUpdateCategory,
  type Category,
} from '@/features/categories'
import type { LocalizedTextFields } from '@/models/common/api'

interface CategoryFormProps {
  open: boolean
  category: Category | null
  onClose: () => void
}

export function CategoryForm({ open, category, onClose }: CategoryFormProps) {
  const isEdit = Boolean(category)
  const [name, setName] = useState<LocalizedTextFields>({
    en: category?.name ?? '',
  })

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
    <AdminDrawer
      open={open}
      title={isEdit ? 'Edit Category' : 'Add Category'}
      onClose={onClose}
    >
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
    </AdminDrawer>
  )
}
