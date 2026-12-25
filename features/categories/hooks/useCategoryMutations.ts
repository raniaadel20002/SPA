'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { categoriesService } from '@/features/categories/services/categoriesService'
import type {
  ApiResponse,
  Category,
  CreateCategoryDto,
  UpdateCategoryDto,
} from '@/features/categories/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { categoryKeys } from './categoryKeys'

function useCategoryMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
      void queryClient.invalidateQueries({ queryKey: categoryKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useCreateCategory(
  options?: Omit<
    UseMutationOptions<ApiResponse<Category>, Error, CreateCategoryDto>,
    'mutationFn'
  >
) {
  return useCategoryMutation(categoriesService.create, options)
}

export function useUpdateCategory(
  options?: Omit<
    UseMutationOptions<ApiResponse<Category>, Error, UpdateCategoryDto>,
    'mutationFn'
  >
) {
  return useCategoryMutation(categoriesService.update, options)
}

export function useDeleteCategory(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useCategoryMutation(categoriesService.remove, options)
}
