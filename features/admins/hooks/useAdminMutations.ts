'use client'

import {
  useMutation,
  useQueryClient,
  type QueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { adminsService } from '@/features/admins/services/adminsService'
import type {
  Admin,
  ApiResponse,
  CreateAdminDto,
  UpdateAdminDto,
} from '@/features/admins/types'
import {
  authService,
  extractTokenIdentity,
  isSuperAdminRole,
  useAuthStore,
} from '@/features/auth'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { adminKeys } from './adminKeys'

function assertSuperAdminAccess(): void {
  const { accessToken, role } = useAuthStore.getState()
  const effectiveRole = role?.trim() || extractTokenIdentity(accessToken).role
  if (!accessToken || !isSuperAdminRole(effectiveRole)) {
    throw new Error(
      'Access denied. SuperAdmin permission is required for Admin management.'
    )
  }
}

function updateCachedAdmin(queryClient: QueryClient, updated: Admin): void {
  queryClient.setQueriesData<ApiResponse<Admin[]> | ApiResponse<Admin>>(
    { queryKey: adminKeys.all },
    (current) => {
      if (!current?.data) return current
      if (Array.isArray(current.data)) {
        return {
          ...current,
          data: current.data.map((item) =>
            item.id === updated.id ? { ...item, ...updated } : item
          ),
        }
      }
      if (
        typeof current.data === 'object' &&
        'id' in current.data &&
        current.data.id === updated.id
      ) {
        return {
          ...current,
          data: { ...current.data, ...updated },
        }
      }
      return current
    }
  )
}

function isCurrentSignedInAdmin(updated: Admin): boolean {
  const { accessToken } = useAuthStore.getState()
  const identity = extractTokenIdentity(accessToken)
  const matchesById =
    identity.adminId !== null && identity.adminId === updated.id
  const matchesByEmail =
    Boolean(identity.email && updated.email) &&
    identity.email!.toLowerCase() === updated.email.trim().toLowerCase()
  return matchesById || matchesByEmail
}

async function refreshSessionTokenAfterRoleChange(): Promise<void> {
  const { refreshToken, setAccessToken } = useAuthStore.getState()
  if (!refreshToken) return

  try {
    const refreshed = await authService.refresh({ refreshToken })
    if (refreshed.data?.accesstoken) {
      setAccessToken(refreshed.data.accesstoken)
    }
  } catch {
    // Store role is already updated; token refresh can complete on next cycle.
  }
}

function useAdminMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>,
  onBeforeInvalidate?: (data: TData) => void | Promise<void>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn: async (variables) => {
      assertSuperAdminAccess()
      return mutationFn(variables)
    },
    onSuccess: async (data, variables, onMutateResult, context) => {
      if (onBeforeInvalidate) {
        await onBeforeInvalidate(data)
      }
      void queryClient.invalidateQueries({ queryKey: adminKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useCreateAdmin(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, CreateAdminDto>,
    'mutationFn'
  >
) {
  return useAdminMutation(adminsService.create, options)
}

export function useUpdateAdmin(
  options?: Omit<
    UseMutationOptions<ApiResponse<Admin>, Error, UpdateAdminDto>,
    'mutationFn'
  >
) {
  const queryClient = useQueryClient()

  return useAdminMutation(adminsService.update, options, (res) => {
    if (res.data) {
      updateCachedAdmin(queryClient, res.data)
    }
  })
}

export function useDeleteAdmin(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useAdminMutation(adminsService.remove, options)
}

function useAdminRoleTransitionMutation(
  mutationFn: (id: number) => Promise<ApiResponse<Admin>>,
  options?: Omit<
    UseMutationOptions<ApiResponse<Admin>, Error, number>,
    'mutationFn'
  >
) {
  const queryClient = useQueryClient()

  return useAdminMutation(mutationFn, options, async (res) => {
    const updated = res.data
    if (!updated) return

    updateCachedAdmin(queryClient, updated)

    if (isCurrentSignedInAdmin(updated)) {
      useAuthStore.getState().setRole(updated.role)
      await refreshSessionTokenAfterRoleChange()
    }
  })
}

export function usePromoteAdmin(
  options?: Omit<
    UseMutationOptions<ApiResponse<Admin>, Error, number>,
    'mutationFn'
  >
) {
  return useAdminRoleTransitionMutation(
    adminsService.promoteToSuperAdmin,
    options
  )
}

export function useDemoteAdmin(
  options?: Omit<
    UseMutationOptions<ApiResponse<Admin>, Error, number>,
    'mutationFn'
  >
) {
  return useAdminRoleTransitionMutation(adminsService.demoteToAdmin, options)
}
