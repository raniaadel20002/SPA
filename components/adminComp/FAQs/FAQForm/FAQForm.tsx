'use client'

import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import {
  useCreateWebsiteFAQ,
  useUpdateWebsiteFAQ,
  type WebsiteFAQ,
} from '@/features/faqs'
import type { LocalizedTextFields } from '@/models/common/api'

interface FAQFormProps {
  open: boolean
  faq: WebsiteFAQ | null
  onClose: () => void
}

export function FAQForm({ open, faq, onClose }: FAQFormProps) {
  const isEdit = Boolean(faq)
  const [text, setText] = useState<LocalizedTextFields>({
    en: faq?.text ?? '',
  })
  const [answer, setAnswer] = useState<LocalizedTextFields>({
    en: faq?.answer ?? '',
  })

  const createMutation = useCreateWebsiteFAQ()
  const updateMutation = useUpdateWebsiteFAQ()
  const isPending = createMutation.isPending || updateMutation.isPending

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isEdit && faq) {
      updateMutation.mutate(
        { id: faq.id, text, answer },
        {
          onSuccess: () => {
            toast.success('FAQ updated', { position: 'top-center' })
            onClose()
          },
        }
      )
      return
    }

    createMutation.mutate(
      { text, answer },
      {
        onSuccess: () => {
          toast.success('FAQ created', { position: 'top-center' })
          onClose()
        },
      }
    )
  }

  return (
    <AdminDrawer
      open={open}
      title={isEdit ? 'Edit FAQ' : 'Add FAQ'}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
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
