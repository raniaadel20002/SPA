'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { packageFAQsService } from '@/features/packages/services/packageFAQsService'
import { packageImagesService } from '@/features/packages/services/packageImagesService'
import { packagesService } from '@/features/packages/services/packagesService'
import type {
  ApiResponse,
  CreatePackageDto,
  CreatePackageFAQDto,
  DeletePackageImageDto,
  Package,
  PackageFAQ,
  ReorderPackageDto,
  SetPrimaryPackageImageDto,
  UpdatePackageDto,
  UpdatePackageFAQDto,
  UploadPackageImagesDto,
  UploadedPackageImage,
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

export function useReorderPackage(
  options?: Omit<
    UseMutationOptions<ApiResponse<Package>, Error, ReorderPackageDto>,
    'mutationFn'
  >
) {
  return usePackageMutation(packagesService.reorder, options)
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

export function useUploadPackageImages(
  options?: Omit<
    UseMutationOptions<
      ApiResponse<UploadedPackageImage[]>,
      Error,
      UploadPackageImagesDto
    >,
    'mutationFn'
  >
) {
  return usePackageMutation(packageImagesService.uploadImages, options)
}

export function useDeletePackageImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, DeletePackageImageDto>,
    'mutationFn'
  >
) {
  return usePackageMutation(packageImagesService.deleteImage, options)
}

export function useSetPrimaryPackageImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, SetPrimaryPackageImageDto>,
    'mutationFn'
  >
) {
  return usePackageMutation(packageImagesService.setPrimaryImage, options)
}

export function useCreatePackageFAQ(
  options?: Omit<
    UseMutationOptions<ApiResponse<PackageFAQ>, Error, CreatePackageFAQDto>,
    'mutationFn'
  >
) {
  return usePackageMutation(packageFAQsService.create, options)
}

export function useUpdatePackageFAQ(
  options?: Omit<
    UseMutationOptions<ApiResponse<PackageFAQ>, Error, UpdatePackageFAQDto>,
    'mutationFn'
  >
) {
  return usePackageMutation(packageFAQsService.update, options)
}

export function useDeletePackageFAQ(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return usePackageMutation(packageFAQsService.remove, options)
}
