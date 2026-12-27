'use client'

import Image from 'next/image'
import { useState } from 'react'
import {
  FiArrowDown,
  FiArrowUp,
  FiEdit2,
  FiImage,
  FiPlus,
  FiTrash2,
} from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import {
  useDeleteHeroImage,
  useHeroImages,
  useReorderHeroImages,
  type HeroImage,
} from '@/features/hero-images'
import { SUPPORTED_LOCALES, type LocaleCode } from '@/shared/i18n'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'
import { HeroImageForm } from '../HeroImageForm/HeroImageForm'

export function HeroImagesList() {
  const [locale, setLocale] = useState<LocaleCode>('en')
  const { data, isLoading } = useHeroImages({
    PageNumber: 1,
    PageSize: 50,
    acceptLanguage: locale,
  })
  const deleteMutation = useDeleteHeroImage()
  const reorderMutation = useReorderHeroImages()

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<HeroImage | null>(null)

  const items = [...(data?.data ?? [])].sort(
    (a, b) =>
      a.displayOrder - b.displayOrder ||
      a.createdAt.localeCompare(b.createdAt)
  )

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= items.length) return

    const reordered = [...items]
    const [moved] = reordered.splice(index, 1)
    reordered.splice(targetIndex, 0, moved)

    reorderMutation.mutate(
      {
        imageOrders: reordered.map((entry, idx) => ({
          imageId: entry.id,
          record: idx + 1,
        })),
      },
      {
        onSuccess: () => {
          toast.success('Hero image order updated', { position: 'top-center' })
        },
      }
    )
  }

  const handleDelete = (item: HeroImage) => {
    if (!window.confirm(`Delete hero image "${item.title || item.id}"?`)) return
    deleteMutation.mutate(item.id, {
      onSuccess: () => {
        toast.success('Hero image deleted', { position: 'top-center' })
      },
    })
  }

  return (
    <AdminShell
      title="Hero Images"
      subtitle="Manage homepage hero banners and display order"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Preview language"
          className="inline-flex items-center gap-1 rounded-full border border-[#1A3419]/15 bg-white p-1"
        >
          {SUPPORTED_LOCALES.map((item) => {
            const isActive = item.code === locale
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setLocale(item.code)}
                className={`h-8 rounded-full px-3.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#1A3419] text-white'
                    : 'text-[#1A3419]/75 hover:text-[#267D32]'
                }`}
              >
                {item.shortLabel}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingItem(null)
            setDrawerOpen(true)
          }}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#267D32] px-5 text-xs font-semibold text-white hover:bg-[#1A3419]"
        >
          <FiPlus size={15} />
          <span>Add Hero Image</span>
        </button>
      </div>

      {locale === 'de' && (
        <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
          Live HeroImage backend currently stores EN and FR (plus RU/RO/PL) and
          falls back to EN for German (DE) requests until Title.De and
          Description.De are added on the server.
        </p>
      )}

      {isLoading ? (
        <div className="rounded-2xl border border-[#1A3419]/10 bg-white p-8 text-center text-sm text-[#1A3419]/65">
          Loading hero images...
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-[#1A3419]/10 bg-white p-8 text-center text-sm text-[#1A3419]/65">
          No hero images found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => {
            const src = resolveMediaUrl(item.imageUrl)
            return (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white shadow-sm"
              >
                <div className="relative flex h-44 w-full items-center justify-center bg-[#E5F2C5]/30 text-[#1A3419]/45">
                  {src ? (
                    <Image
                      src={src}
                      alt={item.title || 'Hero image'}
                      fill
                      unoptimized={/^https?:\/\//i.test(src)}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <FiImage size={28} aria-hidden="true" />
                  )}
                  <span className="absolute top-3 left-3 rounded-full bg-[#1A3419]/85 px-3 py-1 text-[11px] font-semibold text-white">
                    Order #{item.displayOrder}
                  </span>
                </div>

                <div className="p-4">
                  <h2 className="font-serif text-[22px] leading-snug font-medium text-[#1A3419]">
                    {item.title || 'Untitled Hero'}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs text-[#1A3419]/70">
                    {item.description || 'No description'}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleMove(index, -1)}
                        disabled={index === 0 || reorderMutation.isPending}
                        aria-label="Move hero image earlier"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 text-[#1A3419] hover:border-[#267D32] hover:text-[#267D32] disabled:opacity-40"
                      >
                        <FiArrowUp size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMove(index, 1)}
                        disabled={
                          index === items.length - 1 ||
                          reorderMutation.isPending
                        }
                        aria-label="Move hero image later"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 text-[#1A3419] hover:border-[#267D32] hover:text-[#267D32] disabled:opacity-40"
                      >
                        <FiArrowDown size={13} />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingItem(item)
                          setDrawerOpen(true)
                        }}
                        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#1A3419]/15 px-3 text-xs font-medium text-[#1A3419] hover:border-[#267D32] hover:text-[#267D32]"
                      >
                        <FiEdit2 size={13} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        disabled={deleteMutation.isPending}
                        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
                      >
                        <FiTrash2 size={13} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {drawerOpen && (
        <HeroImageForm
          key={editingItem?.id ?? 'new'}
          open={drawerOpen}
          item={editingItem}
          listLocale={locale}
          onClose={() => setDrawerOpen(false)}
        />
      )}
    </AdminShell>
  )
}
