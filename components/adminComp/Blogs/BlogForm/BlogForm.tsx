'use client'

import { useState, type FormEvent } from 'react'
import { FiPlus } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { LocalizedInputs } from '@/components/adminComp/Common/LocalizedInputs'
import {
  useCreateBlog,
  useDeleteBlogImage,
  useDeleteBlogSectionImage,
  useUpdateBlog,
  useUploadBlogImage,
  useUploadBlogSectionImage,
  type Blog,
} from '@/features/blogs'
import type { LocalizedTextFields } from '@/models/common/api'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import {
  buildInitialBlogSections,
  uploadBlogMedia,
  useBlobUrlRegistry,
} from './blogImageHelpers'
import { BlogImageField } from './BlogImageField'
import {
  BlogSectionItem,
  resolveSavedSectionId,
  type SectionDraft,
} from './BlogSectionItem'

interface BlogFormProps {
  open: boolean
  blog: Blog | null
  locale?: string
  onClose: () => void
}

export function BlogForm({
  open,
  blog,
  locale = 'en',
  onClose,
}: BlogFormProps) {
  const [createdBlog, setCreatedBlog] = useState<Blog | null>(null)
  const activeBlog = blog ?? createdBlog
  const isEdit = Boolean(activeBlog)

  const [title, setTitle] = useState<LocalizedTextFields>({
    en: blog?.title ?? '',
  })
  const [content, setContent] = useState<LocalizedTextFields>({
    en: blog?.content ?? '',
  })
  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [coverPreviewUrl, setCoverPreviewUrl] = useState<string | null>(null)
  const [savedCoverUrl, setSavedCoverUrl] = useState<string | null>(
    blog?.imageUrl ?? null
  )
  const [sections, setSections] = useState<SectionDraft[]>(() =>
    buildInitialBlogSections(blog)
  )
  const [isSaving, setIsSaving] = useState(false)
  const { registerBlobUrl, revokeBlobUrl } = useBlobUrlRegistry()

  const createMutation = useCreateBlog()
  const updateMutation = useUpdateBlog()
  const uploadCoverMutation = useUploadBlogImage()
  const deleteCoverMutation = useDeleteBlogImage()
  const uploadSectionImgMutation = useUploadBlogSectionImage()
  const deleteSectionImgMutation = useDeleteBlogSectionImage()

  const isPending =
    isSaving ||
    createMutation.isPending ||
    updateMutation.isPending ||
    uploadCoverMutation.isPending ||
    uploadSectionImgMutation.isPending

  const handleCoverFileSelect = (file: File | null) => {
    revokeBlobUrl(coverPreviewUrl)
    setCoverFile(file)
    setCoverPreviewUrl(registerBlobUrl(file))
  }

  const addSection = () => {
    setSections((prev) => {
      const nextNumber =
        prev.reduce((max, item) => Math.max(max, item.sectionNumber), 0) + 1
      return [
        ...prev,
        {
          id: 0,
          sectionNumber: nextNumber,
          title: { en: '' },
          content: { en: '' },
          imageUrl: null,
          imageFile: null,
          previewUrl: null,
        },
      ]
    })
  }

  const updateSection = (index: number, patch: Partial<SectionDraft>) => {
    setSections((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    )
  }

  const handleSectionFileSelect = (index: number, file: File | null) => {
    const current = sections[index]
    if (!current) return
    revokeBlobUrl(current.previewUrl)
    updateSection(index, {
      imageFile: file,
      previewUrl: registerBlobUrl(file),
    })
  }

  const removeSection = (index: number) => {
    const current = sections[index]
    revokeBlobUrl(current?.previewUrl)
    setSections((prev) => prev.filter((_, idx) => idx !== index))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSaving(true)

    try {
      if (isEdit && activeBlog) {
        const res = await updateMutation.mutateAsync({
          id: activeBlog.id,
          title,
          content,
          blogSections: sections.map((s) => ({
            id: s.id,
            sectionNumber: s.sectionNumber,
            title: s.title,
            content: s.content,
          })),
        })
        await uploadBlogMedia({
          savedBlog: res.data ?? activeBlog,
          coverFile,
          draftSections: sections,
          locale,
          uploadCover: uploadCoverMutation.mutateAsync,
          uploadSectionImage: uploadSectionImgMutation.mutateAsync,
        })
        toast.success(blog ? 'Blog updated' : 'Blog created', {
          position: 'top-center',
        })
        onClose()
        return
      }

      const res = await createMutation.mutateAsync({
        title,
        content,
        blogSections: sections.map((s) => ({
          sectionNumber: s.sectionNumber,
          title: s.title,
          content: s.content,
        })),
      })
      if (!res.data?.id) {
        throw new Error('Blog saved, but server did not return its ID.')
      }
      const createdSections = res.data.blogSections ?? []
      const syncedSections = sections.map((draft, idx) => {
        const matchedId = resolveSavedSectionId(createdSections, draft, idx)
        return matchedId ? { ...draft, id: matchedId } : draft
      })
      setCreatedBlog(res.data)
      setSections(syncedSections)
      await uploadBlogMedia({
        savedBlog: res.data,
        coverFile,
        draftSections: syncedSections,
        locale,
        uploadCover: uploadCoverMutation.mutateAsync,
        uploadSectionImage: uploadSectionImgMutation.mutateAsync,
      })
      toast.success('Blog created', { position: 'top-center' })
      onClose()
    } catch {
      // API errors are surfaced by mutation hooks via Sonner toast.
    } finally {
      setIsSaving(false)
    }
  }

  const resolvedSavedCover = resolveMediaUrl(savedCoverUrl)
  const effectiveCoverPreview = coverPreviewUrl ?? resolvedSavedCover

  return (
    <AdminDrawer
      open={open}
      title={blog ? 'Edit Blog Article' : 'Add Blog Article'}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <LocalizedInputs label="Title" value={title} onChange={setTitle} requiredEn />
        <LocalizedInputs
          label="Intro Content"
          value={content}
          onChange={setContent}
          multiline
        />

        <BlogImageField
          label="Cover Image"
          previewUrl={effectiveCoverPreview}
          hasPendingFile={Boolean(coverFile)}
          selectedFileName={coverFile?.name}
          hasSavedImage={Boolean(isEdit && activeBlog && resolvedSavedCover)}
          isBusy={isPending || deleteCoverMutation.isPending}
          onFileSelect={handleCoverFileSelect}
          onClearSelected={() => handleCoverFileSelect(null)}
          onDeleteSaved={
            isEdit && activeBlog && resolvedSavedCover
              ? () =>
                  deleteCoverMutation.mutate(activeBlog.id, {
                    onSuccess: () => {
                      setSavedCoverUrl(null)
                      toast.success('Cover image removed', {
                        position: 'top-center',
                      })
                    },
                  })
              : undefined
          }
        />

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
              Sections ({sections.length})
            </span>
            <button
              type="button"
              onClick={addSection}
              disabled={isPending}
              className="inline-flex items-center gap-1 rounded-full bg-[#E5F2C5] px-3 py-1 text-xs font-semibold text-[#1A3419] disabled:opacity-50"
            >
              <FiPlus size={12} />
              <span>Add Section</span>
            </button>
          </div>

          {sections.map((section, idx) => (
            <BlogSectionItem
              key={`${section.id}-${idx}`}
              section={section}
              isEdit={isEdit}
              isBusy={isPending}
              isDeletingImage={deleteSectionImgMutation.isPending}
              onUpdate={(patch) => updateSection(idx, patch)}
              onFileSelect={(file) => handleSectionFileSelect(idx, file)}
              onDeleteSavedImage={() =>
                deleteSectionImgMutation.mutate(section.id, {
                  onSuccess: () => {
                    updateSection(idx, { imageUrl: null })
                    toast.success('Section image deleted', {
                      position: 'top-center',
                    })
                  },
                })
              }
              onRemove={() => removeSection(idx)}
            />
          ))}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-[#1A3419]/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="h-10 rounded-full border border-[#1A3419]/20 bg-white px-5 text-xs font-semibold text-[#1A3419] disabled:opacity-50"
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
