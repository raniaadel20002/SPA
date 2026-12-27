'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthTokens } from '@/features/auth/types'
import { extractTokenIdentity } from '@/features/auth/utils/roles'

interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  role: string | null
  sessionExpired: boolean
  sessionExpiredMessage: string | null
  setSession: (tokens: AuthTokens) => void
  setAccessToken: (accessToken: string) => void
  setRole: (role: string | null) => void
  clearSession: () => void
  expireSession: (message?: string) => void
  acknowledgeSessionExpired: () => void
}

const DEFAULT_SESSION_EXPIRED_MESSAGE =
  'Your session has expired. Please sign in again.'

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      role: null,
      sessionExpired: false,
      sessionExpiredMessage: null,
      setSession: (tokens) =>
        set({
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          role:
            tokens.role?.trim() ||
            extractTokenIdentity(tokens.accessToken).role ||
            null,
          sessionExpired: false,
          sessionExpiredMessage: null,
        }),
      setAccessToken: (accessToken) =>
        set((state) => ({
          accessToken,
          role: extractTokenIdentity(accessToken).role ?? state.role,
          sessionExpired: false,
          sessionExpiredMessage: null,
        })),
      setRole: (role) =>
        set({
          role: role?.trim() || null,
        }),
      clearSession: () =>
        set({
          accessToken: null,
          refreshToken: null,
          role: null,
          sessionExpired: false,
          sessionExpiredMessage: null,
        }),
      expireSession: (message) =>
        set({
          accessToken: null,
          refreshToken: null,
          role: null,
          sessionExpired: true,
          sessionExpiredMessage:
            message?.trim() || DEFAULT_SESSION_EXPIRED_MESSAGE,
        }),
      acknowledgeSessionExpired: () =>
        set({ sessionExpired: false, sessionExpiredMessage: null }),
    }),
    {
      name: 'spa-auth-session',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        role: state.role,
      }),
    }
  )
)
