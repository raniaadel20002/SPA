'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { programFAQsService } from '@/features/programs/services/programFAQsService'
import { programImagesService } from '@/features/programs/services/programImagesService'
import { programsService } from '@/features/programs/services/programsService'
import type {
  ApiResponse,
  CreateProgramDto,
  CreateProgramFAQDto,
  Program,
  ProgramFAQ,
  ProgramImage,
  ProgramImageActionParams,
  ReorderProgramDto,
  UpdateProgramDto,
  UpdateProgramFAQDto,
  UploadProgramImagesDto,
} from '@/features/programs/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { programKeys } from './programKeys'

function useProgramMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
      void queryClient.invalidateQueries({ queryKey: programKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useCreateProgram(
  options?: Omit<
    UseMutationOptions<ApiResponse<Program>, Error, CreateProgramDto>,
    'mutationFn'
  >
) {
  return useProgramMutation(programsService.create, options)
}

export function useUpdateProgram(
  options?: Omit<
    UseMutationOptions<ApiResponse<Program>, Error, UpdateProgramDto>,
    'mutationFn'
  >
) {
  return useProgramMutation(programsService.update, options)
}

export function useReorderProgram(
  options?: Omit<
    UseMutationOptions<ApiResponse<Program>, Error, ReorderProgramDto>,
    'mutationFn'
  >
) {
  return useProgramMutation(programsService.reorder, options)
}

export function useDeactivateProgram(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useProgramMutation(programsService.deactivate, options)
}

export function useReactivateProgram(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useProgramMutation(programsService.reactivate, options)
}

export function useUploadProgramImages(
  options?: Omit<
    UseMutationOptions<
      ApiResponse<ProgramImage[]>,
      Error,
      UploadProgramImagesDto
    >,
    'mutationFn'
  >
) {
  return useProgramMutation(programImagesService.upload, options)
}

export function useDeleteProgramImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, ProgramImageActionParams>,
    'mutationFn'
  >
) {
  return useProgramMutation(programImagesService.remove, options)
}

export function useSetPrimaryProgramImage(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, ProgramImageActionParams>,
    'mutationFn'
  >
) {
  return useProgramMutation(programImagesService.setPrimary, options)
}

export function useCreateProgramFAQ(
  options?: Omit<
    UseMutationOptions<ApiResponse<ProgramFAQ>, Error, CreateProgramFAQDto>,
    'mutationFn'
  >
) {
  return useProgramMutation(programFAQsService.create, options)
}

export function useUpdateProgramFAQ(
  options?: Omit<
    UseMutationOptions<ApiResponse<ProgramFAQ>, Error, UpdateProgramFAQDto>,
    'mutationFn'
  >
) {
  return useProgramMutation(programFAQsService.update, options)
}

export function useDeleteProgramFAQ(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useProgramMutation(programFAQsService.remove, options)
}
