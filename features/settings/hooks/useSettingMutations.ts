'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { settingsService } from '@/features/settings/services/settingsService'
import type {
  ApiResponse,
  CreateSettingDto,
  Setting,
  UpdateSettingDto,
} from '@/features/settings/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { settingKeys } from './settingKeys'

function useSettingMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
      void queryClient.invalidateQueries({ queryKey: settingKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useCreateSetting(
  options?: Omit<
    UseMutationOptions<ApiResponse<Setting>, Error, CreateSettingDto>,
    'mutationFn'
  >
) {
  return useSettingMutation(settingsService.create, options)
}

export function useUpdateSetting(
  options?: Omit<
    UseMutationOptions<ApiResponse<Setting>, Error, UpdateSettingDto>,
    'mutationFn'
  >
) {
  return useSettingMutation(settingsService.update, options)
}

export function useDeleteSetting(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, string>,
    'mutationFn'
  >
) {
  return useSettingMutation(settingsService.remove, options)
}
