'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { galleryService } from '@/features/gallery/services/galleryService'
import type {
  AddGalleryImageDto,
  ApiResponse,
  GalleryImage,
} from '@/features/gallery/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { galleryKeys } from './galleryKeys'

function useGalleryMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
      void queryClient.invalidateQueries({ queryKey: galleryKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useAddGalleryImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<GalleryImage>, Error, AddGalleryImageDto>,
    'mutationFn'
  >
) {
  return useGalleryMutation(galleryService.addImage, options)
}

export function useDeleteGalleryImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useGalleryMutation(galleryService.deleteImage, options)
}
