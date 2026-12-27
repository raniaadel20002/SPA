'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { FiImage, FiTrash2, FiUpload, FiX } from 'react-icons/fi'

interface BlogImageFieldProps {
  label: string
  previewUrl: string | null
  hasPendingFile: boolean
  selectedFileName?: string
  hasSavedImage: boolean
  isBusy?: boolean
  onFileSelect: (file: File | null) => void
  onClearSelected: () => void
  onDeleteSaved?: () => void
}

export function BlogImageField({
  label,
  previewUrl,
  hasPendingFile,
  selectedFileName,
  hasSavedImage,
  isBusy = false,
  onFileSelect,
  onClearSelected,
  onDeleteSaved,
}: BlogImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [failedPreviewUrl, setFailedPreviewUrl] = useState<string | null>(null)

  const usablePreviewUrl =
    previewUrl && failedPreviewUrl !== previewUrl ? previewUrl : null
  const isUnoptimized = Boolean(
    usablePreviewUrl &&
      (usablePreviewUrl.startsWith('blob:') ||
        /^https?:\/\//i.test(usablePreviewUrl))
  )

  const handleClear = () => {
    if (inputRef.current) {
      inputRef.current.value = ''
    }
    onClearSelected()
  }

  return (
    <div className="space-y-2.5 rounded-xl border border-[#1A3419]/12 bg-[#F8F8EF]/65 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
            {label}
          </span>
          {hasPendingFile ? (
            <span className="rounded-full bg-[#E5F2C5] px-2 py-0.5 text-[10px] font-semibold text-[#1A3419]">
              Ready to upload
            </span>
          ) : hasSavedImage ? (
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#267D32] ring-1 ring-[#1A3419]/12">
              Current
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          {hasPendingFile && (
            <button
              type="button"
              onClick={handleClear}
              disabled={isBusy}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1A3419]/75 hover:text-[#1A3419] disabled:opacity-50"
            >
              <FiX size={13} />
              <span>Clear Selection</span>
            </button>
          )}
          {hasSavedImage && onDeleteSaved && (
            <button
              type="button"
              onClick={onDeleteSaved}
              disabled={isBusy}
              className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline disabled:opacity-50"
            >
              <FiTrash2 size={12} />
              <span>Remove Current</span>
            </button>
          )}
        </div>
      </div>

      <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-[#1A3419]/10 bg-white text-[#1A3419]/45">
        {usablePreviewUrl ? (
          <Image
            src={usablePreviewUrl}
            alt={label}
            fill
            unoptimized={isUnoptimized}
            sizes="460px"
            onError={() => setFailedPreviewUrl(usablePreviewUrl)}
            className="object-cover object-center"
          />
        ) : (
          <div className="flex flex-col items-center gap-1.5 px-4 text-center">
            <FiImage size={24} aria-hidden="true" />
            <span className="text-xs font-medium text-[#1A3419]/55">
              {previewUrl && failedPreviewUrl === previewUrl
                ? 'Unable to load image preview'
                : 'No image selected'}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1A3419]/18 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1A3419] transition-colors hover:border-[#267D32] hover:text-[#267D32]">
          <FiUpload size={13} aria-hidden="true" />
          <span>
            {hasPendingFile || hasSavedImage ? 'Change Image' : 'Choose Image'}
          </span>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            disabled={isBusy}
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null
              setFailedPreviewUrl(null)
              onFileSelect(file)
            }}
            className="sr-only"
          />
        </label>

        {selectedFileName && (
          <span className="max-w-[240px] truncate text-xs text-[#1A3419]/70">
            {selectedFileName}
          </span>
        )}
      </div>
    </div>
  )
}
