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
  ADMIN_ROLES,
  authService,
  extractTokenIdentity,
  isSuperAdminRole,
  useAuthStore,
} from '@/features/auth'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { adminKeys } from './adminKeys'

function getEffectiveSessionRole(): string | null {
  const { accessToken, role } = useAuthStore.getState()
  return role?.trim() || extractTokenIdentity(accessToken).role
}

function assertSuperAdminAccess(): void {
  const { accessToken } = useAuthStore.getState()
  const effectiveRole = getEffectiveSessionRole()
  if (!accessToken || !isSuperAdminRole(effectiveRole)) {
    throw new Error(
      'Access denied. SuperAdmin permission is required for Admin management.'
    )
  }
}

function updateCachedAdmin(
  queryClient: QueryClient,
  adminId: number,
  updated: Partial<Admin>
): void {
  queryClient.setQueriesData<ApiResponse<Admin[]> | ApiResponse<Admin>>(
    { queryKey: adminKeys.all },
    (current) => {
      if (!current?.data) return current
      if (Array.isArray(current.data)) {
        return {
          ...current,
          data: current.data.map((item) =>
            item.id === adminId ? { ...item, ...updated } : item
          ),
        }
      }
      if (
        typeof current.data === 'object' &&
        'id' in current.data &&
        current.data.id === adminId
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

function isCurrentSignedInAdmin(
  adminId: number,
  updatedEmail?: string | null
): boolean {
  const { accessToken } = useAuthStore.getState()
  const identity = extractTokenIdentity(accessToken)
  const matchesById =
    identity.adminId !== null && identity.adminId === adminId
  const matchesByEmail =
    Boolean(identity.email && updatedEmail) &&
    identity.email!.toLowerCase() === updatedEmail!.trim().toLowerCase()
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
    // Role state is synced explicitly after refresh attempt.
  }
}

function useAdminMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>,
  onBeforeInvalidate?: (
    data: TData,
    variables: TVariables
  ) => void | Promise<void>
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
        await onBeforeInvalidate(data, variables)
      }
      if (isSuperAdminRole(getEffectiveSessionRole())) {
        void queryClient.invalidateQueries({ queryKey: adminKeys.all })
      }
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

  return useAdminMutation(adminsService.update, options, (res, variables) => {
    if (res.data && typeof res.data === 'object') {
      updateCachedAdmin(queryClient, res.data.id ?? variables.id, res.data)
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
  targetRole: string,
  options?: Omit<
    UseMutationOptions<ApiResponse<Admin>, Error, number>,
    'mutationFn'
  >
) {
  const queryClient = useQueryClient()

  return useAdminMutation(mutationFn, options, async (res, adminId) => {
    const updated =
      res.data && typeof res.data === 'object' ? res.data : undefined
    const resolvedRole = updated?.role?.trim() || targetRole
    const targetId = updated?.id ?? adminId

    updateCachedAdmin(queryClient, targetId, {
      ...(updated ?? {}),
      id: targetId,
      role: resolvedRole,
    })

    if (isCurrentSignedInAdmin(targetId, updated?.email)) {
      const store = useAuthStore.getState()
      const demotedSelf = !isSuperAdminRole(resolvedRole)
      if (demotedSelf) {
        store.markRoleDemotedRedirect(true)
        queryClient.removeQueries({ queryKey: adminKeys.all })
      }
      store.setRole(resolvedRole)
      await refreshSessionTokenAfterRoleChange()
      useAuthStore.getState().setRole(resolvedRole)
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
    ADMIN_ROLES.SUPER_ADMIN,
    options
  )
}

export function useDemoteAdmin(
  options?: Omit<
    UseMutationOptions<ApiResponse<Admin>, Error, number>,
    'mutationFn'
  >
) {
  return useAdminRoleTransitionMutation(
    adminsService.demoteToAdmin,
    ADMIN_ROLES.ADMIN,
    options
  )
}
