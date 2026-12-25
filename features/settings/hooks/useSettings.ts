'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { settingsService } from '@/features/settings/services/settingsService'
import type {
  ApiResponse,
  GetAllSettingsParams,
  Setting,
} from '@/features/settings/types'
import { settingKeys } from './settingKeys'

type SettingsQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Setting[]>, Error, ApiResponse<Setting[]>>,
  'queryKey' | 'queryFn'
>

type SettingQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Setting>, Error, ApiResponse<Setting>>,
  'queryKey' | 'queryFn'
>

export function useSettings(
  params?: GetAllSettingsParams,
  options?: SettingsQueryOptions
) {
  return useQuery({
    queryKey: settingKeys.list(params),
    queryFn: () => settingsService.getAll(params),
    ...options,
  })
}

export function useSetting(id: string, options?: SettingQueryOptions) {
  return useQuery({
    queryKey: settingKeys.detail(id),
    queryFn: () => settingsService.getById(id),
    ...options,
    enabled: Boolean(id?.trim()) && (options?.enabled ?? true),
  })
}

export function useSettingByKey(key: string, options?: SettingQueryOptions) {
  return useQuery({
    queryKey: settingKeys.byKey(key),
    queryFn: () => settingsService.getByKey(key),
    ...options,
    enabled: Boolean(key?.trim()) && (options?.enabled ?? true),
  })
}
