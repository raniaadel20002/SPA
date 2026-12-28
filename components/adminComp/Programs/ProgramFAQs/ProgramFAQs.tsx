'use client'

import { useState, type FormEvent } from 'react'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import { useMultiLocaleEntity } from '@/features/common/hooks/useMultiLocaleEntity'
import {
  programFAQsService,
  useCreateProgramFAQ,
  useDeleteProgramFAQ,
  useProgramFAQs,
  useUpdateProgramFAQ,
  type Program,
  type ProgramFAQ,
} from '@/features/programs'
import type { LocalizedTextFields } from '@/models/common/api'

interface ProgramFAQsProps {
  open: boolean
  program: Program
  locale: string
  onClose: () => void
}

interface ProgramFAQEditorProps {
  programId: number
  editing: ProgramFAQ | null
  locale: string
  initialText: LocalizedTextFields
  initialAnswer: LocalizedTextFields
  onCancelEdit: () => void
  onSaved: () => void
}

function ProgramFAQEditor({
  programId,
  editing,
  initialText,
  initialAnswer,
  onCancelEdit,
  onSaved,
}: ProgramFAQEditorProps) {
  const createMutation = useCreateProgramFAQ()
  const updateMutation = useUpdateProgramFAQ()

  const [text, setText] = useState<LocalizedTextFields>(initialText)
  const [answer, setAnswer] = useState<LocalizedTextFields>(initialAnswer)
  const isPending = createMutation.isPending || updateMutation.isPending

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
            toast.success('Program FAQ updated', { position: 'top-center' })
            onSaved()
          },
        }
      )
      return
    }

    createMutation.mutate(
      { programId, text, answer },
      {
        onSuccess: () => {
          toast.success('Program FAQ added', { position: 'top-center' })
          setText({})
          setAnswer({})
          onSaved()
        },
      }
    )
  }

  return (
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
            onClick={onCancelEdit}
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
  )
}

export function ProgramFAQs({
  open,
  program,
  locale,
  onClose,
}: ProgramFAQsProps) {
  const { data, isLoading } = useProgramFAQs(
    {
      ProgramId: program.id,
      PageNumber: 1,
      PageSize: 50,
      acceptLanguage: locale,
    },
    { enabled: open }
  )
  const deleteMutation = useDeleteProgramFAQ()
  const [editing, setEditing] = useState<ProgramFAQ | null>(null)
  const editingId = editing?.id ?? 0

  const { en, de, fr, isLoading: isLoadingEdit } = useMultiLocaleEntity({
    enabled: open && editingId > 0,
    getQueryKey: (loc) => ['program-faqs', 'detail', editingId, loc],
    fetchByLocale: (loc) => programFAQsService.getById(editingId, loc),
  })

  const faqs = data?.data ?? []
  const initialText: LocalizedTextFields = editing
    ? {
        en: en?.text ?? (locale === 'en' ? editing.text : '') ?? '',
        de: de?.text ?? (locale === 'de' ? editing.text : undefined),
        fr: fr?.text ?? (locale === 'fr' ? editing.text : undefined),
      }
    : {}
  const initialAnswer: LocalizedTextFields = editing
    ? {
        en: en?.answer ?? (locale === 'en' ? editing.answer : '') ?? '',
        de: de?.answer ?? (locale === 'de' ? editing.answer : undefined),
        fr: fr?.answer ?? (locale === 'fr' ? editing.answer : undefined),
      }
    : {}

  return (
    <AdminDrawer
      open={open}
      title="Program FAQs"
      subtitle={program.name}
      onClose={onClose}
    >
      <div className="space-y-6">
        {editing && isLoadingEdit ? (
          <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#1A3419]/10 bg-white p-6 text-xs text-[#1A3419]/70">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#267D32] border-t-transparent" />
            <span>Loading FAQ translations...</span>
          </div>
        ) : (
          <ProgramFAQEditor
            key={editing?.id ?? 'new'}
            programId={program.id}
            editing={editing}
            locale={locale}
            initialText={initialText}
            initialAnswer={initialAnswer}
            onCancelEdit={() => setEditing(null)}
            onSaved={() => setEditing(null)}
          />
        )}

        <div className="space-y-3">
          {isLoading ? (
            <p className="text-center text-sm text-[#1A3419]/65">
              Loading FAQs...
            </p>
          ) : faqs.length === 0 ? (
            <p className="text-center text-sm text-[#1A3419]/65">
              No FAQs added for this program yet.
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
                      onClick={() => setEditing(faq)}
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
                            toast.success('Program FAQ deleted', {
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
