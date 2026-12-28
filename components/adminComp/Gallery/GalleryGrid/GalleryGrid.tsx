'use client'

import Image from 'next/image'
import { useState } from 'react'
import { FiImage, FiPlus, FiTrash2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import { ConfirmActionButtons } from '@/components/adminComp/Common/ConfirmActionButtons'
import {
  countFeaturedGalleryImages,
  MAX_FEATURED_GALLERY_IMAGES,
  useDeleteGalleryImage,
  useGalleryImages,
  type GalleryImage,
} from '@/features/gallery'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { GalleryForm } from '../GalleryForm/GalleryForm'

export function GalleryGrid() {
  const { data, isLoading } = useGalleryImages()
  const deleteMutation = useDeleteGalleryImage()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)

  const images = data?.data ?? []
  const featuredCount = countFeaturedGalleryImages(images)

  const handleDelete = (item: GalleryImage) => {
    setConfirmDeleteId(null)
    deleteMutation.mutate(item.id, {
      onSuccess: () => {
        toast.success('Gallery image deleted', { position: 'top-center' })
      },
    })
  }

  return (
    <AdminShell title="Gallery" subtitle="Manage spa gallery photos">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center rounded-full bg-[#E5F2C5]/75 px-3.5 py-1.5 text-xs font-semibold text-[#1A3419]">
          Featured on Home: {featuredCount} / {MAX_FEATURED_GALLERY_IMAGES}
        </span>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#267D32] px-5 text-xs font-semibold text-white hover:bg-[#1A3419]"
        >
          <FiPlus size={15} />
          <span>Upload Photo</span>
        </button>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-[#1A3419]/10 bg-white p-8 text-center text-sm text-[#1A3419]/65">
          Loading gallery...
        </div>
      ) : images.length === 0 ? (
        <div className="rounded-2xl border border-[#1A3419]/10 bg-white p-8 text-center text-sm text-[#1A3419]/65">
          No gallery photos found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {images.map((item) => {
            const src = resolveMediaUrl(item.imageUrl)
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white shadow-sm"
              >
                <div className="relative flex aspect-[4/3] w-full items-center justify-center bg-[#E5F2C5]/30 text-[#1A3419]/45">
                  {src ? (
                    <Image
                      src={src}
                      alt={`Gallery image ${item.id}`}
                      fill
                      unoptimized={/^https?:\/\//i.test(src)}
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover"
                    />
                  ) : (
                    <FiImage size={28} aria-hidden="true" />
                  )}
                  {item.isFeatured && (
                    <span className="absolute top-3 left-3 rounded-full bg-[#E5F2C5] px-2.5 py-0.5 text-[11px] font-semibold text-[#1A3419]">
                      Featured
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-xs font-medium text-[#1A3419]/70">
                    Photo #{item.id}
                  </span>
                  {confirmDeleteId === item.id ? (
                    <ConfirmActionButtons
                      disabled={deleteMutation.isPending}
                      onConfirm={() => handleDelete(item)}
                      onCancel={() => setConfirmDeleteId(null)}
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      disabled={deleteMutation.isPending}
                      aria-label={`Delete photo ${item.id}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-700 hover:bg-red-50 disabled:opacity-50"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {drawerOpen && (
        <GalleryForm open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      )}
    </AdminShell>
  )
}
