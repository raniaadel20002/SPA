'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { blogsService } from '@/features/blogs/services/blogsService'
import type {
  ApiResponse,
  Blog,
  CreateBlogDto,
  UpdateBlogDto,
  UploadBlogImageDto,
  UploadBlogSectionImageDto,
} from '@/features/blogs/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { blogKeys } from './blogKeys'

function useBlogMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
      void queryClient.invalidateQueries({ queryKey: blogKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useCreateBlog(
  options?: Omit<
    UseMutationOptions<ApiResponse<Blog>, Error, CreateBlogDto>,
    'mutationFn'
  >
) {
  return useBlogMutation(blogsService.create, options)
}

export function useUpdateBlog(
  options?: Omit<
    UseMutationOptions<ApiResponse<Blog>, Error, UpdateBlogDto>,
    'mutationFn'
  >
) {
  return useBlogMutation(blogsService.update, options)
}

export function useDeleteBlog(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useBlogMutation(blogsService.remove, options)
}

export function useUploadBlogImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, UploadBlogImageDto>,
    'mutationFn'
  >
) {
  return useBlogMutation(blogsService.uploadImage, options)
}

export function useUploadBlogSectionImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, UploadBlogSectionImageDto>,
    'mutationFn'
  >
) {
  return useBlogMutation(blogsService.uploadSectionImage, options)
}

export function useDeleteBlogImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useBlogMutation(blogsService.deleteImage, options)
}

export function useDeleteBlogSectionImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useBlogMutation(blogsService.deleteSectionImage, options)
}
