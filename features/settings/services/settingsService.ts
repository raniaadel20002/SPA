import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  CreateSettingDto,
  GetAllSettingsParams,
  Setting,
  UpdateSettingDto,
} from '@/models/settings/setting'

const SETTING_ENDPOINTS = {
  getAll: '/api/Settings/GetAll',
  getById: (id: string) => `/api/Settings/GetById/${encodeURIComponent(id)}`,
  getByKey: (key: string) =>
    `/api/Settings/GetByKey/${encodeURIComponent(key)}`,
  create: '/api/Settings/Create',
  update: '/api/Settings/Update',
  delete: (id: string) => `/api/Settings/Delete/${encodeURIComponent(id)}`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const settingsService = {
  async getAll(
    params?: GetAllSettingsParams
  ): Promise<ApiResponse<Setting[]>> {
    const queryParams: Record<string, number> = {}
    if (params?.PageNumber !== undefined) {
      queryParams.PageNumber = params.PageNumber
    }
    if (params?.PageSize !== undefined) {
      queryParams.PageSize = params.PageSize
    }

    const { data } = await apiClient.get<ApiResponse<Setting[]>>(
      SETTING_ENDPOINTS.getAll,
      { params: queryParams }
    )
    return ensureSuccess(data)
  },

  async getById(id: string): Promise<ApiResponse<Setting>> {
    const { data } = await apiClient.get<ApiResponse<Setting>>(
      SETTING_ENDPOINTS.getById(id)
    )
    return ensureSuccess(data)
  },

  async getByKey(key: string): Promise<ApiResponse<Setting>> {
    const { data } = await apiClient.get<ApiResponse<Setting>>(
      SETTING_ENDPOINTS.getByKey(key)
    )
    return ensureSuccess(data)
  },

  async create(payload: CreateSettingDto): Promise<ApiResponse<Setting>> {
    const { data } = await apiClient.post<ApiResponse<Setting>>(
      SETTING_ENDPOINTS.create,
      payload
    )
    return ensureSuccess(data)
  },

  async update(payload: UpdateSettingDto): Promise<ApiResponse<Setting>> {
    const { data } = await apiClient.put<ApiResponse<Setting>>(
      SETTING_ENDPOINTS.update,
      payload
    )
    return ensureSuccess(data)
  },

  async remove(id: string): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      SETTING_ENDPOINTS.delete(id)
    )
    return ensureSuccess(data)
  },
}
