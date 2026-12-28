'use client'

import { FiTrash2 } from 'react-icons/fi'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import type { LocalizedTextFields } from '@/models/common/api'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { BlogImageField } from './BlogImageField'

export interface SectionDraft {
  clientKey: string
  id: number
  sectionNumber: number
  title: LocalizedTextFields
  content: LocalizedTextFields
  imageUrl?: string | null
  imageFile: File | null
  previewUrl: string | null
}

export function resolveSavedSectionId(
  savedSections: ReadonlyArray<{ id: number; sectionNumber: number }>,
  draft: SectionDraft,
  draftIndex: number
): number | null {
  if (draft.id > 0) return draft.id
  const byNumber = savedSections.find(
    (item) => item.sectionNumber === draft.sectionNumber
  )
  if (byNumber && byNumber.id > 0) return byNumber.id
  const byIndex = savedSections[draftIndex]
  return byIndex && byIndex.id > 0 ? byIndex.id : null
}

interface BlogSectionItemProps {
  section: SectionDraft
  isEdit: boolean
  isBusy: boolean
  isDeletingImage: boolean
  onUpdate: (patch: Partial<SectionDraft>) => void
  onFileSelect: (file: File | null) => void
  onDeleteSavedImage?: () => void
  onRemove: () => void
}

export function BlogSectionItem({
  section,
  isEdit,
  isBusy,
  isDeletingImage,
  onUpdate,
  onFileSelect,
  onDeleteSavedImage,
  onRemove,
}: BlogSectionItemProps) {
  const resolvedSavedImg = resolveMediaUrl(section.imageUrl)
  const previewUrl = section.previewUrl ?? resolvedSavedImg
  const hasSavedImage = Boolean(isEdit && section.id > 0 && resolvedSavedImg)

  return (
    <div className="space-y-3 rounded-2xl border border-[#1A3419]/12 bg-white p-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#267D32]">
          Section #{section.sectionNumber}
        </span>
        <button
          type="button"
          onClick={onRemove}
          disabled={isBusy}
          aria-label="Remove section"
          className="text-red-700 hover:opacity-75 disabled:opacity-50"
        >
          <FiTrash2 size={14} />
        </button>
      </div>

      <LocalizedInputs
        label="Section Title"
        value={section.title}
        onChange={(next) => onUpdate({ title: next })}
      />
      <LocalizedInputs
        label="Section Content"
        value={section.content}
        onChange={(next) => onUpdate({ content: next })}
        multiline
      />

      <BlogImageField
        label="Section Image"
        previewUrl={previewUrl}
        hasPendingFile={Boolean(section.imageFile)}
        selectedFileName={section.imageFile?.name}
        hasSavedImage={hasSavedImage}
        isBusy={isBusy || isDeletingImage}
        onFileSelect={onFileSelect}
        onClearSelected={() => onFileSelect(null)}
        onDeleteSaved={hasSavedImage ? onDeleteSavedImage : undefined}
      />
    </div>
  )
}
