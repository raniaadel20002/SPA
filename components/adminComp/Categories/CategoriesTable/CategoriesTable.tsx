'use client'

import { useState } from 'react'
import { FiEdit2, FiPlus, FiTrash2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import { ConfirmActionButtons } from '@/components/adminComp/Common/ConfirmActionButtons'
import {
  useCategories,
  useDeleteCategory,
  type Category,
} from '@/features/categories'
import { CategoryForm } from '../CategoryForm/CategoryForm'

export function CategoriesTable() {
  const [locale, setLocale] = useState('en')
  const { data, isLoading } = useCategories({
    pageNumber: 1,
    pageSize: 50,
    acceptLanguage: locale,
  })
  const deleteMutation = useDeleteCategory()

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editing, setEditing] = useState<Category | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)
  const categories = data?.data ?? []

  const handleDelete = (category: Category) => {
    setConfirmDeleteId(null)
    deleteMutation.mutate(category.id, {
      onSuccess: () => {
        toast.success('Category deleted', { position: 'top-center' })
      },
    })
  }

  return (
    <AdminShell
      title="Categories"
      subtitle="Manage spa program categories"
      locale={locale}
      onLocaleChange={setLocale}
    >
      <div className="mb-5 flex justify-end">
        <button
          type="button"
          onClick={() => {
            setEditing(null)
            setDrawerOpen(true)
          }}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#267D32] px-5 text-xs font-semibold text-white hover:bg-[#1A3419]"
        >
          <FiPlus size={15} />
          <span>Add Category</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            Loading categories...
          </div>
        ) : categories.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            No categories found.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#1A3419]/10 bg-[#F6F3EC] text-[11px] font-semibold tracking-wider text-[#1A3419]/70 uppercase">
              <tr>
                <th className="px-5 py-3.5">ID</th>
                <th className="px-5 py-3.5">Name</th>
                <th className="px-5 py-3.5">Programs</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A3419]/8">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-[#F8F8EF]/60">
                  <td className="px-5 py-3.5 text-[#1A3419]/65">#{cat.id}</td>
                  <td className="px-5 py-3.5 font-medium">{cat.name}</td>
                  <td className="px-5 py-3.5">{cat.programCount}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex justify-end gap-2">
                      {confirmDeleteId === cat.id ? (
                        <ConfirmActionButtons
                          disabled={deleteMutation.isPending}
                          onConfirm={() => handleDelete(cat)}
                          onCancel={() => setConfirmDeleteId(null)}
                        />
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setEditing(cat)
                              setDrawerOpen(true)
                            }}
                            aria-label={`Edit ${cat.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                          >
                            <FiEdit2 size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(cat.id)}
                            disabled={deleteMutation.isPending}
                            aria-label={`Delete ${cat.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-700 hover:bg-red-50 disabled:opacity-50"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {drawerOpen && (
        <CategoryForm
          key={editing?.id ?? 'new'}
          open={drawerOpen}
          category={editing}
          locale={locale}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </AdminShell>
  )
}
