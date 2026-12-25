import type { GetAllSettingsParams } from '@/models/settings/setting'

export const settingKeys = {
  all: ['settings'] as const,
  lists: () => [...settingKeys.all, 'list'] as const,
  list: (params?: GetAllSettingsParams) =>
    [...settingKeys.lists(), params ?? {}] as const,
  details: () => [...settingKeys.all, 'detail'] as const,
  detail: (id: string) => [...settingKeys.details(), id] as const,
  byKey: (key: string) => [...settingKeys.details(), 'key', key] as const,
}
