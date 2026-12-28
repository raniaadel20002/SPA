'use client'

import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import { useMultiLocaleEntity } from '@/features/common/hooks/useMultiLocaleEntity'
import {
  useCreateWebsiteFAQ,
  useUpdateWebsiteFAQ,
  websiteFaqKeys,
  websiteFAQsService,
  type WebsiteFAQ,
} from '@/features/faqs'
import type { LocalizedTextFields } from '@/models/common/api'

interface FAQFormProps {
  open: boolean
  faq: WebsiteFAQ | null
  locale?: string
  onClose: () => void
}

interface FAQFormBodyProps {
  faq: WebsiteFAQ | null
  initialText: LocalizedTextFields
  initialAnswer: LocalizedTextFields
  onClose: () => void
}

function FAQFormBody({
  faq,
  initialText,
  initialAnswer,
  onClose,
}: FAQFormBodyProps) {
  const isEdit = Boolean(faq)
  const [text, setText] = useState<LocalizedTextFields>(initialText)
  const [answer, setAnswer] = useState<LocalizedTextFields>(initialAnswer)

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
  )
}

export function FAQForm({
  open,
  faq,
  locale = 'en',
  onClose,
}: FAQFormProps) {
  const isEdit = Boolean(faq)
  const faqId = faq?.id ?? 0

  const { en, de, fr, isLoading } = useMultiLocaleEntity({
    enabled: open && isEdit && faqId > 0,
    getQueryKey: (loc) => websiteFaqKeys.detail(faqId, loc),
    fetchByLocale: (loc) =>
      websiteFAQsService.getById({ id: faqId, acceptLanguage: loc }),
  })

  const effectiveFaq = en ?? faq
  const initialText: LocalizedTextFields = isEdit
    ? {
        en: en?.text ?? (locale === 'en' ? faq?.text : '') ?? '',
        de: de?.text ?? (locale === 'de' ? faq?.text : undefined),
        fr: fr?.text ?? (locale === 'fr' ? faq?.text : undefined),
      }
    : {}
  const initialAnswer: LocalizedTextFields = isEdit
    ? {
        en: en?.answer ?? (locale === 'en' ? faq?.answer : '') ?? '',
        de: de?.answer ?? (locale === 'de' ? faq?.answer : undefined),
        fr: fr?.answer ?? (locale === 'fr' ? faq?.answer : undefined),
      }
    : {}

  return (
    <AdminDrawer
      open={open}
      title={isEdit ? 'Edit FAQ' : 'Add FAQ'}
      onClose={onClose}
    >
      {isLoading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-xs font-medium text-[#1A3419]/70">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#267D32] border-t-transparent" />
          <span>Loading FAQ details...</span>
        </div>
      ) : (
        <FAQFormBody
          key={effectiveFaq?.id ?? 'new'}
          faq={effectiveFaq}
          initialText={initialText}
          initialAnswer={initialAnswer}
          onClose={onClose}
        />
      )}
    </AdminDrawer>
  )
}
