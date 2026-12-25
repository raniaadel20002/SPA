import type { PaginationParams } from '@/models/common/api'

export interface Setting {
  id: string
  key: string
  value: string
  createdAt: string
  updatedAt: string | null
}

export type GetAllSettingsParams = PaginationParams

export interface CreateSettingDto {
  key: string
  value: string
}

export interface UpdateSettingDto {
  id: string
  key: string
  value: string
}
