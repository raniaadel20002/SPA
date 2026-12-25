'use client'

import { useState, type FormEvent } from 'react'
import { FiPlus, FiTrash2 } from 'react-icons/fi'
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

interface BlogFormProps {
  open: boolean
  blog: Blog | null
  onClose: () => void
}

interface SectionDraft {
  id: number
  sectionNumber: number
  title: LocalizedTextFields
  content: LocalizedTextFields
  imageUrl?: string
}

export function BlogForm({ open, blog, onClose }: BlogFormProps) {
  const isEdit = Boolean(blog)
  const [title, setTitle] = useState<LocalizedTextFields>({
    en: blog?.title ?? '',
  })
  const [content, setContent] = useState<LocalizedTextFields>({
    en: blog?.content ?? '',
  })
  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [sections, setSections] = useState<SectionDraft[]>(
    () =>
      blog?.blogSections?.map((s) => ({
        id: s.id,
        sectionNumber: s.sectionNumber,
        title: { en: s.title },
        content: { en: s.content },
        imageUrl: s.imageUrl,
      })) ?? []
  )

  const createMutation = useCreateBlog()
  const updateMutation = useUpdateBlog()
  const uploadCoverMutation = useUploadBlogImage()
  const deleteCoverMutation = useDeleteBlogImage()
  const uploadSectionImgMutation = useUploadBlogSectionImage()
  const deleteSectionImgMutation = useDeleteBlogSectionImage()

  const isPending = createMutation.isPending || updateMutation.isPending

  const addSection = () => {
    setSections((prev) => [
      ...prev,
      {
        id: 0,
        sectionNumber: prev.length + 1,
        title: { en: '' },
        content: { en: '' },
      },
    ])
  }

  const updateSection = (index: number, patch: Partial<SectionDraft>) => {
    setSections((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    )
  }

  const removeSection = (index: number) => {
    setSections((prev) => prev.filter((_, idx) => idx !== index))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isEdit && blog) {
      updateMutation.mutate(
        {
          id: blog.id,
          title,
          content,
          blogSections: sections.map((s) => ({
            id: s.id,
            sectionNumber: s.sectionNumber,
            title: s.title,
            content: s.content,
          })),
        },
        {
          onSuccess: async () => {
            if (coverFile) {
              await uploadCoverMutation.mutateAsync({
                blogId: blog.id,
                file: coverFile,
              })
            }
            toast.success('Blog updated', { position: 'top-center' })
            onClose()
          },
        }
      )
      return
    }

    createMutation.mutate(
      {
        title,
        content,
        blogSections: sections.map((s) => ({
          sectionNumber: s.sectionNumber,
          title: s.title,
          content: s.content,
        })),
      },
      {
        onSuccess: async (res) => {
          if (coverFile && res.data?.id) {
            await uploadCoverMutation.mutateAsync({
              blogId: res.data.id,
              file: coverFile,
            })
          }
          toast.success('Blog created', { position: 'top-center' })
          onClose()
        },
      }
    )
  }

  return (
    <AdminDrawer
      open={open}
      title={isEdit ? 'Edit Blog Article' : 'Add Blog Article'}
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

        <div className="rounded-xl border border-[#1A3419]/12 bg-white p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
              Cover Image
            </span>
            {isEdit && blog?.imageUrl && (
              <button
                type="button"
                onClick={() =>
                  deleteCoverMutation.mutate(blog.id, {
                    onSuccess: () =>
                      toast.success('Cover image removed', {
                        position: 'top-center',
                      }),
                  })
                }
                className="text-xs font-medium text-red-700 hover:underline"
              >
                Remove Current
              </button>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setCoverFile(e.target.files?.[0] ?? null)}
            className="mt-2 block w-full text-xs text-[#1A3419]"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
              Sections ({sections.length})
            </span>
            <button
              type="button"
              onClick={addSection}
              className="inline-flex items-center gap-1 rounded-full bg-[#E5F2C5] px-3 py-1 text-xs font-semibold text-[#1A3419]"
            >
              <FiPlus size={12} />
              <span>Add Section</span>
            </button>
          </div>

          {sections.map((section, idx) => (
            <div
              key={`${section.id}-${idx}`}
              className="space-y-3 rounded-2xl border border-[#1A3419]/12 bg-white p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#267D32]">
                  Section #{section.sectionNumber}
                </span>
                <button
                  type="button"
                  onClick={() => removeSection(idx)}
                  aria-label="Remove section"
                  className="text-red-700 hover:opacity-75"
                >
                  <FiTrash2 size={14} />
                </button>
              </div>

              <LocalizedInputs
                label="Section Title"
                value={section.title}
                onChange={(next) => updateSection(idx, { title: next })}
              />
              <LocalizedInputs
                label="Section Content"
                value={section.content}
                onChange={(next) => updateSection(idx, { content: next })}
                multiline
              />

              {isEdit && blog && section.id > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1A3419]/10 pt-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (!file) return
                      uploadSectionImgMutation.mutate(
                        { blogId: blog.id, sectionId: section.id, file },
                        {
                          onSuccess: () =>
                            toast.success('Section image uploaded', {
                              position: 'top-center',
                            }),
                        }
                      )
                    }}
                    className="text-xs"
                  />
                  {section.imageUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        deleteSectionImgMutation.mutate(section.id, {
                          onSuccess: () =>
                            toast.success('Section image deleted', {
                              position: 'top-center',
                            }),
                        })
                      }
                      className="text-xs font-medium text-red-700 hover:underline"
                    >
                      Delete Image
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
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
    </AdminDrawer>
  )
}
