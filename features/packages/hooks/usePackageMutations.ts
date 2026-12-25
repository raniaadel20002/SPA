'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { packagesService } from '@/features/packages/services/packagesService'
import type {
  ApiResponse,
  CreatePackageDto,
  Package,
  UpdatePackageDto,
} from '@/features/packages/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { packageKeys } from './packageKeys'

function usePackageMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
      void queryClient.invalidateQueries({ queryKey: packageKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useCreatePackage(
  options?: Omit<
    UseMutationOptions<ApiResponse<Package>, Error, CreatePackageDto>,
    'mutationFn'
  >
) {
  return usePackageMutation(packagesService.create, options)
}

export function useUpdatePackage(
  options?: Omit<
    UseMutationOptions<ApiResponse<Package>, Error, UpdatePackageDto>,
    'mutationFn'
  >
) {
  return usePackageMutation(packagesService.update, options)
}

export function useDeactivatePackage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return usePackageMutation(packagesService.deactivate, options)
}

export function useReactivatePackage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return usePackageMutation(packagesService.reactivate, options)
}
