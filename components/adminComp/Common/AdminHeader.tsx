'use client'

import { useRouter } from 'next/navigation'
import { FiLogOut, FiMenu } from 'react-icons/fi'
import { toast } from 'sonner'
import {
  isSuperAdminRole,
  useAuthStore,
  useCurrentAdminRole,
  useLogout,
} from '@/features/auth'

interface AdminHeaderProps {
  title: string
  subtitle?: string
  locale?: string
  onLocaleChange?: (locale: string) => void
  onOpenSidebar: () => void
}

export function AdminHeader({
  title,
  subtitle,
  onOpenSidebar,
}: AdminHeaderProps) {
  const router = useRouter()
  const { refreshToken, clearSession } = useAuthStore()
  const role = useCurrentAdminRole()
  const isSuperAdmin = isSuperAdminRole(role)
  const logoutMutation = useLogout()

  const handleLogout = () => {
    if (!refreshToken) {
      clearSession()
      router.replace('/admin/login')
      return
    }
    logoutMutation.mutate(
      { refreshToken },
      {
        onSuccess: () => {
          toast.success('Signed out', { position: 'top-center' })
          router.replace('/admin/login')
        },
        onError: () => {
          clearSession()
          router.replace('/admin/login')
        },
      }
    )
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[#1A3419]/10 bg-[#F8F8EF]/95 px-5 py-4 backdrop-blur-md sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Open navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1A3419]/15 bg-white text-[#1A3419] lg:hidden"
          >
            <FiMenu size={18} />
          </button>

          <div>
            <h1 className="font-serif text-[28px] leading-tight font-medium text-[#1A3419] sm:text-[32px]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs text-[#1A3419]/65 sm:text-[13px]">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">


          {role && (
            <span
              className={`hidden rounded-full px-3.5 py-1.5 text-xs font-semibold sm:inline-flex ${
                isSuperAdmin
                  ? 'bg-[#1A3419] text-[#BDE64A]'
                  : 'bg-[#E5F2C5] text-[#1A3419]'
              }`}
            >
              {role}
            </span>
          )}

          <button
            type="button"
            onClick={handleLogout}
            disabled={logoutMutation.isPending}
            className="inline-flex h-9 items-center gap-2 rounded-full border border-[#1A3419]/20 bg-white px-4 text-xs font-semibold text-[#1A3419] transition-colors hover:border-[#267D32] hover:text-[#267D32] disabled:opacity-60"
          >
            <FiLogOut size={14} />
            <span>Sign out</span>
          </button>
        </div>
      </div>
    </header>
  )
}
