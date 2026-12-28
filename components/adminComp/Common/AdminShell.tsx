'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { toast } from 'sonner'
import { useAuthStore, useIsSuperAdmin } from '@/features/auth'
import { AdminHeader } from './AdminHeader'
import { AdminSidebar } from './AdminSidebar'

interface AdminShellProps {
  title: string
  subtitle?: string
  locale?: string
  onLocaleChange?: (locale: string) => void
  requireSuperAdmin?: boolean
  children: ReactNode
}

export function AdminShell({
  title,
  subtitle,
  locale,
  onLocaleChange,
  requireSuperAdmin = false,
  children,
}: AdminShellProps) {
  const router = useRouter()
  const accessToken = useAuthStore((state) => state.accessToken)
  const sessionExpired = useAuthStore((state) => state.sessionExpired)
  const sessionExpiredMessage = useAuthStore(
    (state) => state.sessionExpiredMessage
  )
  const isSuperAdmin = useIsSuperAdmin()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const hydrated = useSyncExternalStore(
    (onStoreChange) =>
      useAuthStore.persist?.onFinishHydration?.(onStoreChange) ?? (() => {}),
    () => Boolean(useAuthStore.persist?.hasHydrated?.()),
    () => false
  )

  const isRoleBlocked = hydrated && Boolean(accessToken) && requireSuperAdmin && !isSuperAdmin

  useEffect(() => {
    if (hydrated && !accessToken) {
      router.replace('/admin/login')
      return
    }
    if (isRoleBlocked) {
      const { roleDemotedRedirect, markRoleDemotedRedirect } =
        useAuthStore.getState()
      if (roleDemotedRedirect) {
        markRoleDemotedRedirect(false)
      } else {
        toast.error(
          'Access denied. Only SuperAdmins can access Admin Management.',
          {
            id: 'superadmin-required',
            position: 'top-center',
          }
        )
      }
      router.replace('/admin/dashboard')
    }
  }, [hydrated, accessToken, isRoleBlocked, router])

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F8EF]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#267D32] border-t-transparent" />
      </div>
    )
  }

  if (!accessToken) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F8EF] px-5">
        <div className="max-w-md rounded-2xl border border-[#1A3419]/12 bg-white p-6 text-center shadow-sm">
          <h1 className="font-serif text-2xl font-medium text-[#1A3419]">
            {sessionExpired ? 'Session Expired' : 'Sign In Required'}
          </h1>
          <p className="mt-2 text-sm text-[#1A3419]/75">
            {sessionExpired
              ? `${sessionExpiredMessage ?? 'Your session has expired. Please sign in again.'} Redirecting to sign in.`
              : 'Please sign in to access the admin dashboard.'}
          </p>
          <Link
            href="/admin/login"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[#267D32] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1f6729]"
          >
            Go to Sign In
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8F8EF] text-[#1A3419]">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-h-screen flex-col lg:pl-[260px]">
        <AdminHeader
          title={title}
          subtitle={subtitle}
          locale={locale}
          onLocaleChange={onLocaleChange}
          onOpenSidebar={() => setSidebarOpen(true)}
        />
        <main className="flex-1 p-5 sm:p-8">
          {isRoleBlocked ? (
            <div className="mx-auto max-w-md rounded-2xl border border-[#1A3419]/12 bg-white p-6 text-center shadow-sm">
              <h2 className="font-serif text-2xl font-medium text-[#1A3419]">
                SuperAdmin Access Required
              </h2>
              <p className="mt-2 text-sm text-[#1A3419]/75">
                Only SuperAdmins can view or manage administrator accounts.
                Redirecting to the dashboard.
              </p>
              <Link
                href="/admin/dashboard"
                className="mt-5 inline-flex items-center justify-center rounded-full bg-[#267D32] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1A3419]"
              >
                Back to Dashboard
              </Link>
            </div>
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  )
}
