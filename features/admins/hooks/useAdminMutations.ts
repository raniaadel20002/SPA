'use client'

import {
  useMutation,
  useQueryClient,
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
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { adminKeys } from './adminKeys'

function useAdminMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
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
  return useAdminMutation(adminsService.update, options)
}

export function useDeleteAdmin(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useAdminMutation(adminsService.remove, options)
}
