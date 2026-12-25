'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { heroImagesService } from '@/features/hero-images/services/heroImagesService'
import type {
  ApiResponse,
  CreateHeroImageDto,
  HeroImage,
  ReorderHeroImagesDto,
  UpdateHeroImageDto,
} from '@/features/hero-images/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { heroImageKeys } from './heroImageKeys'

function useHeroImageMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
      void queryClient.invalidateQueries({ queryKey: heroImageKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useCreateHeroImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<HeroImage>, Error, CreateHeroImageDto>,
    'mutationFn'
  >
) {
  return useHeroImageMutation(heroImagesService.create, options)
}

export function useUpdateHeroImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<HeroImage>, Error, UpdateHeroImageDto>,
    'mutationFn'
  >
) {
  return useHeroImageMutation(heroImagesService.update, options)
}

export function useReorderHeroImages(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, ReorderHeroImagesDto>,
    'mutationFn'
  >
) {
  return useHeroImageMutation(heroImagesService.reorder, options)
}

export function useDeleteHeroImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, string>,
    'mutationFn'
  >
) {
  return useHeroImageMutation(heroImagesService.delete, options)
}
