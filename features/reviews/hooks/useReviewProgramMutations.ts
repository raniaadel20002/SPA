'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { reviewProgramsService } from '@/features/reviews/services/reviewProgramsService'
import type {
  ApiResponse,
  CreatePackageReviewDto,
  PackageReview,
  UpdatePackageReviewStatusDto,
} from '@/features/reviews/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { reviewKeys } from './reviewKeys'

function useProgramReviewMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
      void queryClient.invalidateQueries({ queryKey: reviewKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useCreateProgramReview(
  options?: Omit<
    UseMutationOptions<
      ApiResponse<PackageReview>,
      Error,
      CreatePackageReviewDto
    >,
    'mutationFn'
  >
) {
  return useProgramReviewMutation(reviewProgramsService.create, options)
}

export function useUpdateProgramReviewStatus(
  options?: Omit<
    UseMutationOptions<
      ApiResponse<PackageReview>,
      Error,
      UpdatePackageReviewStatusDto
    >,
    'mutationFn'
  >
) {
  return useProgramReviewMutation(reviewProgramsService.updateStatus, options)
}

export function useDeleteProgramReview(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useProgramReviewMutation(reviewProgramsService.remove, options)
}
