'use client'

import Image from 'next/image'
import { useState, type ChangeEvent } from 'react'
import { FiImage, FiStar, FiTrash2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import {
  useDeleteProgramImage,
  useProgram,
  useSetPrimaryProgramImage,
  useUploadProgramImages,
  type Program,
} from '@/features/programs'
import { resolveMediaUrl } from '@/shared/utils/mediaUrl'

interface ProgramImagesProps {
  open: boolean
  program: Program
  locale: string
  onClose: () => void
}

export function ProgramImages({
  open,
  program,
  locale,
  onClose,
}: ProgramImagesProps) {
  const { data } = useProgram(
    { id: program.id, acceptLanguage: locale },
    { enabled: open }
  )
  const uploadMutation = useUploadProgramImages()
  const deleteMutation = useDeleteProgramImage()
  const primaryMutation = useSetPrimaryProgramImage()
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  const images = data?.data?.images ?? program.images ?? []

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectedFiles(Array.from(event.target.files ?? []))
  }

  const handleUpload = () => {
    if (selectedFiles.length === 0) {
      toast.error('Please select at least one image.', {
        position: 'top-center',
      })
      return
    }
    uploadMutation.mutate(
      { id: program.id, images: selectedFiles },
      {
        onSuccess: () => {
          toast.success('Images uploaded', { position: 'top-center' })
          setSelectedFiles([])
        },
      }
    )
  }

  return (
    <AdminDrawer
      open={open}
      title="Program Images"
      subtitle={program.name}
      onClose={onClose}
    >
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#1A3419]/10 bg-white p-4">
          <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
            Upload Images
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="mt-2 block w-full text-xs text-[#1A3419]"
          />
          <button
            type="button"
            onClick={handleUpload}
            disabled={uploadMutation.isPending || selectedFiles.length === 0}
            className="mt-3 h-9 rounded-full bg-[#267D32] px-5 text-xs font-semibold text-white hover:bg-[#1A3419] disabled:opacity-50"
          >
            {uploadMutation.isPending ? 'Uploading...' : 'Upload Selected'}
          </button>
        </div>

        {images.length === 0 ? (
          <p className="text-center text-sm text-[#1A3419]/65">
            No images uploaded for this program yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {images.map((img) => {
              const src = resolveMediaUrl(img.imageUrl)
              return (
                <div
                  key={img.id}
                  className="overflow-hidden rounded-xl border border-[#1A3419]/10 bg-white"
                >
                  <div className="relative flex h-32 w-full items-center justify-center bg-[#E5F2C5]/30 text-[#1A3419]/45">
                    {src ? (
                      <Image
                        src={src}
                        alt={program.name}
                        fill
                        unoptimized={/^https?:\/\//i.test(src)}
                        sizes="240px"
                        className="object-cover"
                      />
                    ) : (
                      <FiImage size={24} aria-hidden="true" />
                    )}
                  </div>
                  <div className="flex items-center justify-between p-2">
                    <button
                      type="button"
                      onClick={() =>
                        primaryMutation.mutate(
                          { id: program.id, imageId: img.id },
                          {
                            onSuccess: () =>
                              toast.success('Primary image updated', {
                                position: 'top-center',
                              }),
                          }
                        )
                      }
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        img.isPrimary
                          ? 'bg-[#E5F2C5] text-[#1A3419]'
                          : 'border border-[#1A3419]/15 text-[#1A3419]/75 hover:border-[#267D32]'
                      }`}
                    >
                      <FiStar size={12} />
                      <span>{img.isPrimary ? 'Primary' : 'Set Primary'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        deleteMutation.mutate(
                          { id: program.id, imageId: img.id },
                          {
                            onSuccess: () =>
                              toast.success('Image deleted', {
                                position: 'top-center',
                              }),
                          }
                        )
                      }
                      aria-label="Delete image"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-red-200 text-red-700 hover:bg-red-50"
                    >
                      <FiTrash2 size={12} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div className="flex justify-end border-t border-[#1A3419]/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-full border border-[#1A3419]/20 bg-white px-5 text-xs font-semibold text-[#1A3419]"
          >
            Close
          </button>
        </div>
      </div>
    </AdminDrawer>
  )
}
