import apiClient from '@/clientApi/apiConfig'
import type {
  Admin,
  CreateAdminDto,
  GetAllAdminsParams,
  UpdateAdminDto,
} from '@/models/admins/admin'
import type { ApiResponse } from '@/models/common/api'

const ADMIN_ENDPOINTS = {
  base: '/api/Admins',
  byId: (id: number) => `/api/Admins/${id}`,
  promoteToSuperAdmin: (id: number) =>
    `/api/Admins/${id}/promote-to-super-admin`,
  demoteToAdmin: (id: number) => `/api/Admins/${id}/demote-to-admin`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const adminsService = {
  async getAll(params?: GetAllAdminsParams): Promise<ApiResponse<Admin[]>> {
    const queryParams: Record<string, number> = {}
    if (params?.PageNumber !== undefined) {
      queryParams.PageNumber = params.PageNumber
    }
    if (params?.PageSize !== undefined) {
      queryParams.PageSize = params.PageSize
    }

    const { data } = await apiClient.get<ApiResponse<Admin[]>>(
      ADMIN_ENDPOINTS.base,
      { params: queryParams }
    )
    return ensureSuccess(data)
  },

  async getById(id: number): Promise<ApiResponse<Admin>> {
    const { data } = await apiClient.get<ApiResponse<Admin>>(
      ADMIN_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },

  async create(payload: CreateAdminDto): Promise<ApiResponse<string>> {
    const { data } = await apiClient.post<ApiResponse<string>>(
      ADMIN_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async update(payload: UpdateAdminDto): Promise<ApiResponse<Admin>> {
    const { data } = await apiClient.put<ApiResponse<Admin>>(
      ADMIN_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async remove(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      ADMIN_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },

  async promoteToSuperAdmin(id: number): Promise<ApiResponse<Admin>> {
    const { data } = await apiClient.put<ApiResponse<Admin>>(
      ADMIN_ENDPOINTS.promoteToSuperAdmin(id)
    )
    return ensureSuccess(data)
  },

  async demoteToAdmin(id: number): Promise<ApiResponse<Admin>> {
    const { data } = await apiClient.put<ApiResponse<Admin>>(
      ADMIN_ENDPOINTS.demoteToAdmin(id)
    )
    return ensureSuccess(data)
  },
}
