'use client'

import {
  extractTokenIdentity,
  isSuperAdminRole,
  type AuthIdentity,
} from '@/features/auth/utils/roles'
import { useAuthStore } from './useAuthStore'

export function useCurrentAdminRole(): string | null {
  const role = useAuthStore((state) => state.role)
  const accessToken = useAuthStore((state) => state.accessToken)
  return role?.trim() || extractTokenIdentity(accessToken).role || null
}

export function useIsSuperAdmin(): boolean {
  const role = useCurrentAdminRole()
  return isSuperAdminRole(role)
}

export function useCurrentAuthIdentity(): AuthIdentity {
  const role = useCurrentAdminRole()
  const accessToken = useAuthStore((state) => state.accessToken)
  const tokenIdentity = extractTokenIdentity(accessToken)
  return {
    adminId: tokenIdentity.adminId,
    email: tokenIdentity.email,
    role: role ?? tokenIdentity.role,
  }
}
