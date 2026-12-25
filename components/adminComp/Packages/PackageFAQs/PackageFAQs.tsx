'use client'

import { useState, type FormEvent } from 'react'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import {
  useCreatePackageFAQ,
  useDeletePackageFAQ,
  usePackageFAQs,
  useUpdatePackageFAQ,
  type Package,
  type PackageFAQ,
} from '@/features/packages'
import type { LocalizedTextFields } from '@/models/common/api'

interface PackageFAQsProps {
  open: boolean
  pkg: Package
  locale: string
  onClose: () => void
}

export function PackageFAQs({ open, pkg, locale, onClose }: PackageFAQsProps) {
  const { data, isLoading } = usePackageFAQs(
    { PackageId: pkg.id, PageNumber: 1, PageSize: 50, acceptLanguage: locale },
    { enabled: open }
  )
  const createMutation = useCreatePackageFAQ()
  const updateMutation = useUpdatePackageFAQ()
  const deleteMutation = useDeletePackageFAQ()

  const [editing, setEditing] = useState<PackageFAQ | null>(null)
  const [text, setText] = useState<LocalizedTextFields>({})
  const [answer, setAnswer] = useState<LocalizedTextFields>({})

  const faqs = data?.data ?? []
  const isPending = createMutation.isPending || updateMutation.isPending

  const resetForm = () => {
    setEditing(null)
    setText({})
    setAnswer({})
  }

  const startEdit = (faq: PackageFAQ) => {
    setEditing(faq)
    setText({ en: faq.text })
    setAnswer({ en: faq.answer })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!text.en?.trim() || !answer.en?.trim()) {
      toast.error('English question and answer are required.', {
        position: 'top-center',
      })
      return
    }

    if (editing) {
      updateMutation.mutate(
        { id: editing.id, text, answer },
        {
          onSuccess: () => {
            toast.success('Package FAQ updated', { position: 'top-center' })
            resetForm()
          },
        }
      )
      return
    }

    createMutation.mutate(
      { packageId: pkg.id, text, answer },
      {
        onSuccess: () => {
          toast.success('Package FAQ added', { position: 'top-center' })
          resetForm()
        },
      }
    )
  }

  return (
    <AdminDrawer
      open={open}
      title="Package FAQs"
      subtitle={pkg.name}
      onClose={onClose}
    >
      <div className="space-y-6">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-[#1A3419]/10 bg-white p-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold tracking-wider text-[#1A3419]/75 uppercase">
              {editing ? 'Edit FAQ' : 'Add FAQ'}
            </h3>
            {editing && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-medium text-[#267D32] hover:underline"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <LocalizedInputs
            label="Question"
            value={text}
            onChange={setText}
            requiredEn
          />
          <LocalizedInputs
            label="Answer"
            value={answer}
            onChange={setAnswer}
            multiline
            requiredEn
          />

          <button
            type="submit"
            disabled={isPending}
            className="h-9 rounded-full bg-[#267D32] px-5 text-xs font-semibold text-white hover:bg-[#1A3419] disabled:opacity-50"
          >
            {isPending ? 'Saving...' : editing ? 'Update FAQ' : 'Add FAQ'}
          </button>
        </form>

        <div className="space-y-3">
          {isLoading ? (
            <p className="text-center text-sm text-[#1A3419]/65">
              Loading FAQs...
            </p>
          ) : faqs.length === 0 ? (
            <p className="text-center text-sm text-[#1A3419]/65">
              No FAQs added for this package yet.
            </p>
          ) : (
            faqs.map((faq) => (
              <div
                key={faq.id}
                className="rounded-xl border border-[#1A3419]/10 bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#1A3419]">
                      {faq.text}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#1A3419]/75">
                      {faq.answer}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(faq)}
                      aria-label="Edit FAQ"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                    >
                      <FiEdit2 size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        deleteMutation.mutate(faq.id, {
                          onSuccess: () =>
                            toast.success('Package FAQ deleted', {
                              position: 'top-center',
                            }),
                        })
                      }
                      aria-label="Delete FAQ"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-red-200 text-red-700 hover:bg-red-50"
                    >
                      <FiTrash2 size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex justify-end border-t border-[#1A3419]/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-full border border-[#1A3419]/20 bg-white px-5 text-xs font-semibold text-[#1A3419]"
          >
            Close
          </button>
        </div>
      </div>
    </AdminDrawer>
  )
}
