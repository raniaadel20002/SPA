'use client'

import Image from 'next/image'
import { useState } from 'react'
import { FiEdit2, FiImage, FiPlus, FiTrash2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import { ConfirmActionButtons } from '@/components/adminComp/Common/ConfirmActionButtons'
import { useBlogs, useDeleteBlog, type Blog } from '@/features/blogs'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { BlogForm } from '../BlogForm/BlogForm'

export function BlogsTable() {
  const [locale, setLocale] = useState('en')
  const { data, isLoading } = useBlogs({
    PageNumber: 1,
    PageSize: 50,
    acceptLanguage: locale,
  })
  const deleteMutation = useDeleteBlog()

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editing, setEditing] = useState<Blog | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)
  const blogs = data?.data ?? []

  const handleDelete = (blog: Blog) => {
    setConfirmDeleteId(null)
    deleteMutation.mutate(blog.id, {
      onSuccess: () => {
        toast.success('Blog deleted', { position: 'top-center' })
      },
    })
  }

  return (
    <AdminShell
      title="Blogs"
      subtitle="Manage blog articles and sections"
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
          <span>Add Blog</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            Loading blogs...
          </div>
        ) : blogs.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            No blog articles found.
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#1A3419]/10 bg-[#F6F3EC] text-[11px] font-semibold tracking-wider text-[#1A3419]/70 uppercase">
              <tr>
                <th className="px-5 py-3.5">Title</th>
                <th className="px-5 py-3.5">Sections</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A3419]/8">
              {blogs.map((blog) => {
                const coverSrc = resolveMediaUrl(blog.imageUrl)
                return (
                  <tr key={blog.id} className="hover:bg-[#F8F8EF]/60">
                    <td className="px-5 py-3.5 font-medium">
                      <div className="flex items-center gap-3">
                        <span className="relative inline-flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#E5F2C5]/40 text-[#1A3419]/45">
                          {coverSrc ? (
                            <Image
                              src={coverSrc}
                              alt={blog.title}
                              fill
                              unoptimized={/^https?:\/\//i.test(coverSrc)}
                              sizes="56px"
                              className="object-cover"
                            />
                          ) : (
                            <FiImage size={16} aria-hidden="true" />
                          )}
                        </span>
                        <span>{blog.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[#1A3419]/75">
                      {blog.blogSections?.length ?? 0}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-2">
                        {confirmDeleteId === blog.id ? (
                          <ConfirmActionButtons
                            disabled={deleteMutation.isPending}
                            onConfirm={() => handleDelete(blog)}
                            onCancel={() => setConfirmDeleteId(null)}
                          />
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setEditing(blog)
                                setDrawerOpen(true)
                              }}
                              aria-label={`Edit ${blog.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                            >
                              <FiEdit2 size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(blog.id)}
                              disabled={deleteMutation.isPending}
                              aria-label={`Delete ${blog.title}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-700 hover:bg-red-50 disabled:opacity-50"
                            >
                              <FiTrash2 size={14} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>

      {drawerOpen && (
        <BlogForm
          key={editing?.id ?? 'new'}
          open={drawerOpen}
          blog={editing}
          locale={locale}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </AdminShell>
  )
}
