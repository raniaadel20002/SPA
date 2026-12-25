'use client'

import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { useAddGalleryImage } from '@/features/gallery'

interface GalleryFormProps {
  open: boolean
  onClose: () => void
}

export function GalleryForm({ open, onClose }: GalleryFormProps) {
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [isFeatured, setIsFeatured] = useState(false)
  const addMutation = useAddGalleryImage()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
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

        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#1A3419]">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="accent-[#267D32]"
          />
          <span>Feature on homepage mosaic</span>
        </label>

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
