'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { websiteFAQsService } from '@/features/faqs/services/websiteFAQsService'
import type {
  ApiResponse,
  CreateWebsiteFAQDto,
  UpdateWebsiteFAQDto,
  WebsiteFAQ,
} from '@/features/faqs/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { websiteFaqKeys } from './websiteFaqKeys'

function useWebsiteFAQMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
      void queryClient.invalidateQueries({ queryKey: websiteFaqKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useCreateWebsiteFAQ(
  options?: Omit<
    UseMutationOptions<ApiResponse<WebsiteFAQ>, Error, CreateWebsiteFAQDto>,
    'mutationFn'
  >
) {
  return useWebsiteFAQMutation(websiteFAQsService.create, options)
}

export function useUpdateWebsiteFAQ(
  options?: Omit<
    UseMutationOptions<ApiResponse<WebsiteFAQ>, Error, UpdateWebsiteFAQDto>,
    'mutationFn'
  >
) {
  return useWebsiteFAQMutation(websiteFAQsService.update, options)
}

export function useDeleteWebsiteFAQ(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useWebsiteFAQMutation(websiteFAQsService.remove, options)
}
