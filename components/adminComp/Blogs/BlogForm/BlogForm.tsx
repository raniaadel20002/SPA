'use client'

import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { blogKeys, blogsService, type Blog } from '@/features/blogs'
import { useMultiLocaleEntity } from '@/features/common/hooks/useMultiLocaleEntity'
import type { LocalizedTextFields } from '@/models/common/api'
import { BlogFormBody } from './BlogFormBody'
import { buildInitialBlogSections } from './blogImageHelpers'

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
  const isEdit = Boolean(blog)
  const blogId = blog?.id ?? 0

  const { en, de, fr, isLoading } = useMultiLocaleEntity({
    enabled: open && isEdit && blogId > 0,
    getQueryKey: (loc) => blogKeys.detail(blogId, loc),
    fetchByLocale: (loc) =>
      blogsService.getById({ id: blogId, acceptLanguage: loc }),
  })

  const effectiveBlog = en ?? blog
  const initialTitle: LocalizedTextFields = isEdit
    ? {
        en: en?.title ?? (locale === 'en' ? blog?.title : '') ?? '',
        de: de?.title ?? (locale === 'de' ? blog?.title : undefined),
        fr: fr?.title ?? (locale === 'fr' ? blog?.title : undefined),
      }
    : {}
  const initialContent: LocalizedTextFields = isEdit
    ? {
        en: en?.content ?? (locale === 'en' ? blog?.content : '') ?? '',
        de: de?.content ?? (locale === 'de' ? blog?.content : undefined),
        fr: fr?.content ?? (locale === 'fr' ? blog?.content : undefined),
      }
    : {}
  const initialSections = isEdit
    ? buildInitialBlogSections(effectiveBlog, de, fr)
    : []

  return (
    <AdminDrawer
      open={open}
      title={blog ? 'Edit Blog Article' : 'Add Blog Article'}
      onClose={onClose}
    >
      {isLoading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-xs font-medium text-[#1A3419]/70">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#267D32] border-t-transparent" />
          <span>Loading blog details...</span>
        </div>
      ) : (
        <BlogFormBody
          key={effectiveBlog?.id ?? 'new'}
          blog={effectiveBlog}
          locale={locale}
          initialTitle={initialTitle}
          initialContent={initialContent}
          initialSections={initialSections}
          onClose={onClose}
        />
      )}
    </AdminDrawer>
  )
}
