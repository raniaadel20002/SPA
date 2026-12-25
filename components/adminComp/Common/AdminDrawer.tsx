'use client'

import type { ReactNode } from 'react'
import { FiX } from 'react-icons/fi'

interface AdminDrawerProps {
  open: boolean
  title: string
  subtitle?: string
  onClose: () => void
  children: ReactNode
}

/**
 * Side drawer for Admin Add/Edit forms.
 * Keeps the desktop Admin Sidebar visible and never closes on outside clicks.
 */
export function AdminDrawer({
  open,
  title,
  subtitle,
  onClose,
  children,
}: AdminDrawerProps) {
  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-drawer-title"
      className="fixed inset-y-0 right-0 left-0 z-40 flex justify-end lg:left-[260px]"
    >
      <div
        aria-hidden="true"
        className="fixed inset-y-0 right-0 left-0 bg-[#1A3419]/30 backdrop-blur-[2px] lg:left-[260px]"
      />

      <div className="relative z-10 flex h-full w-full max-w-[560px] flex-col border-l border-[#1A3419]/12 bg-[#F8F8EF] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#1A3419]/10 bg-[#F6F3EC] px-6 py-5">
          <div>
            <h2
              id="admin-drawer-title"
              className="font-serif text-[26px] leading-tight font-medium text-[#1A3419]"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs text-[#1A3419]/70">{subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1A3419]/15 bg-white text-[#1A3419] transition-colors hover:border-[#267D32] hover:text-[#267D32]"
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
      </div>
    </div>
  )
}
