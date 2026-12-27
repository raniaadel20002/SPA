'use client'

import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import {
  useCreateHeroImage,
  useHeroImage,
  useUpdateHeroImage,
  type HeroImage,
} from '@/features/hero-images'
import type { LocalizedTextFields } from '@/models/common/api'

interface HeroImageFormProps {
  open: boolean
  item: HeroImage | null
  listLocale?: string
  onClose: () => void
}

interface HeroImageFormBodyProps {
  item: HeroImage | null
  initialTitle: LocalizedTextFields
  initialDescription: LocalizedTextFields
  onClose: () => void
}

function resolveDistinctLocaleText(
  localeText: string | undefined,
  englishText: string | undefined
): string | undefined {
  if (localeText === undefined) return undefined
  if (localeText === (englishText ?? '')) return undefined
  return localeText
}

function HeroImageFormBody({
  item,
  initialTitle,
  initialDescription,
  onClose,
}: HeroImageFormBodyProps) {
  const isEdit = Boolean(item)
  const [title, setTitle] = useState<LocalizedTextFields>(initialTitle)
  const [description, setDescription] =
    useState<LocalizedTextFields>(initialDescription)
  const [displayOrder, setDisplayOrder] = useState(
    String(item?.displayOrder ?? 1)
  )
  const [imageFile, setImageFile] = useState<File | null>(null)

  const createMutation = useCreateHeroImage()
  const updateMutation = useUpdateHeroImage()
  const isPending = createMutation.isPending || updateMutation.isPending

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const order = Number(displayOrder) || 0

    if (isEdit && item) {
      updateMutation.mutate(
        {
          id: item.id,
          title,
          description,
          displayOrder: order,
          imageFile: imageFile ?? undefined,
        },
        {
          onSuccess: () => {
            toast.success('Hero image updated', { position: 'top-center' })
            onClose()
          },
        }
      )
      return
    }

    if (!imageFile) {
      toast.error('Please select an image file.', { position: 'top-center' })
      return
    }

    createMutation.mutate(
      {
        title,
        description,
        displayOrder: order,
        imageFile,
      },
      {
        onSuccess: () => {
          toast.success('Hero image created', { position: 'top-center' })
          onClose()
        },
      }
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <LocalizedInputs label="Title" value={title} onChange={setTitle} />
      <LocalizedInputs
        label="Description"
        value={description}
        onChange={setDescription}
        multiline
      />

      <p className="rounded-xl border border-[#1A3419]/10 bg-[#F6F3EC] px-3.5 py-2.5 text-xs text-[#1A3419]/75">
        English (EN) and French (FR) are saved by the current HeroImage backend
        API. German (DE) requests fall back to English on the server unless
        Title.De and Description.De are enabled on the backend.
      </p>

      <div>
        <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
          Display Order *
        </label>
        <input
          type="number"
          required
          value={displayOrder}
          onChange={(e) => setDisplayOrder(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
          Image File {isEdit ? '(optional)' : '*'}
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
          className="mt-1.5 block w-full rounded-xl border border-[#1A3419]/15 bg-white p-2 text-xs text-[#1A3419]"
        />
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

export function HeroImageForm({
  open,
  item,
  listLocale = 'en',
  onClose,
}: HeroImageFormProps) {
  const isEdit = Boolean(item)
  const itemId = item?.id ?? ''

  const enQuery = useHeroImage(
    { id: itemId, acceptLanguage: 'en' },
    { enabled: open && isEdit, staleTime: 0, gcTime: 0 }
  )
  const deQuery = useHeroImage(
    { id: itemId, acceptLanguage: 'de' },
    { enabled: open && isEdit, staleTime: 0, gcTime: 0 }
  )
  const frQuery = useHeroImage(
    { id: itemId, acceptLanguage: 'fr' },
    { enabled: open && isEdit, staleTime: 0, gcTime: 0 }
  )

  const isLoadingTranslations =
    isEdit && (enQuery.isPending || deQuery.isPending || frQuery.isPending)

  const enTitle =
    enQuery.data?.data?.title ??
    (item && listLocale === 'en' ? item.title : '')
  const enDescription =
    enQuery.data?.data?.description ??
    (item && listLocale === 'en' ? item.description : '')

  const frTitle =
    frQuery.data?.data?.title ??
    (item && listLocale === 'fr' ? item.title : '')
  const frDescription =
    frQuery.data?.data?.description ??
    (item && listLocale === 'fr' ? item.description : '')

  const initialTitle: LocalizedTextFields = isEdit
    ? {
        en: enTitle,
        de: resolveDistinctLocaleText(deQuery.data?.data?.title, enTitle),
        fr: frTitle,
      }
    : {}

  const initialDescription: LocalizedTextFields = isEdit
    ? {
        en: enDescription,
        de: resolveDistinctLocaleText(
          deQuery.data?.data?.description,
          enDescription
        ),
        fr: frDescription,
      }
    : {}

  return (
    <AdminDrawer
      open={open}
      title={isEdit ? 'Edit Hero Image' : 'Add Hero Image'}
      subtitle="Localized title, description, display order, and image upload"
      onClose={onClose}
    >
      {isLoadingTranslations ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-xs font-medium text-[#1A3419]/70">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#267D32] border-t-transparent" />
          <span>Loading hero translations...</span>
        </div>
      ) : (
        <HeroImageFormBody
          key={item?.id ?? 'new'}
          item={item}
          initialTitle={initialTitle}
          initialDescription={initialDescription}
          onClose={onClose}
        />
      )}
    </AdminDrawer>
  )
}
