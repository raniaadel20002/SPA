'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import {
  countFeaturedGalleryImages,
  FEATURED_GALLERY_LIMIT_MESSAGE,
  MAX_FEATURED_GALLERY_IMAGES,
  useAddGalleryImage,
  useGalleryImages,
} from '@/features/gallery'

const FEATURED_LIMIT_TOAST_ID = 'featured-gallery-limit'

interface GalleryFormProps {
  open: boolean
  onClose: () => void
}

export function GalleryForm({ open, onClose }: GalleryFormProps) {
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [isFeatured, setIsFeatured] = useState(false)
  const hasShownLimitToastRef = useRef(false)
  const { data: galleryData, isLoading: isGalleryLoading } = useGalleryImages()
  const addMutation = useAddGalleryImage()

  const featuredCount = countFeaturedGalleryImages(galleryData?.data)
  const isAtFeaturedLimit = featuredCount >= MAX_FEATURED_GALLERY_IMAGES
  const exceedsFeaturedLimit = isFeatured && isAtFeaturedLimit

  useEffect(() => {
    if (!exceedsFeaturedLimit) {
      hasShownLimitToastRef.current = false
    }
  }, [exceedsFeaturedLimit])

  const showFeaturedLimitToastOnce = () => {
    if (hasShownLimitToastRef.current) return
    hasShownLimitToastRef.current = true
    toast.error(FEATURED_GALLERY_LIMIT_MESSAGE, {
      id: FEATURED_LIMIT_TOAST_ID,
      position: 'top-center',
    })
  }

  const handleFeaturedChange = (checked: boolean) => {
    setIsFeatured(checked)
    if (!checked) {
      hasShownLimitToastRef.current = false
      toast.dismiss(FEATURED_LIMIT_TOAST_ID)
      return
    }
    if (isAtFeaturedLimit) {
      showFeaturedLimitToastOnce()
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isFeatured && !galleryData) {
      toast.error(
        isGalleryLoading
          ? 'Please wait while featured gallery count loads.'
          : 'Unable to verify featured image count. Please try again.',
        { id: 'featured-gallery-check', position: 'top-center' }
      )
      return
    }

    if (exceedsFeaturedLimit) {
      showFeaturedLimitToastOnce()
      return
    }

    if (!imageFile) {
      toast.error('Please select an image file.', { position: 'top-center' })
      return
    }

    addMutation.mutate(
      { imageFile, isFeatured },
      {
        onSuccess: () => {
          toast.success('Gallery image uploaded', { position: 'top-center' })
          onClose()
        },
      }
    )
  }

  return (
    <AdminDrawer
      open={open}
      title="Upload Gallery Photo"
      subtitle="Add a photo to the spa gallery"
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
            Image File *
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
            className="mt-1.5 block w-full rounded-xl border border-[#1A3419]/15 bg-white p-2.5 text-xs text-[#1A3419]"
          />
        </div>

        <div className="space-y-2">
          <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#1A3419]">
            <input
              type="checkbox"
              checked={isFeatured}
              aria-invalid={exceedsFeaturedLimit}
              onChange={(e) => handleFeaturedChange(e.target.checked)}
              className="accent-[#267D32]"
            />
            <span>Feature on homepage mosaic</span>
          </label>

          <p className="text-xs text-[#1A3419]/65">
            Featured on Home: {featuredCount} / {MAX_FEATURED_GALLERY_IMAGES}
            {isAtFeaturedLimit ? ' (maximum reached)' : ''}
          </p>

          {exceedsFeaturedLimit && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
            >
              {FEATURED_GALLERY_LIMIT_MESSAGE}
            </p>
          )}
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
            disabled={addMutation.isPending}
            className="h-10 rounded-full bg-[#267D32] px-6 text-xs font-semibold text-white hover:bg-[#1A3419] disabled:opacity-60"
          >
            {addMutation.isPending ? 'Uploading...' : 'Upload'}
          </button>
        </div>
      </form>
    </AdminDrawer>
  )
}
