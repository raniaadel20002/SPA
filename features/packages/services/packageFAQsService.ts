import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  CreatePackageFAQDto,
  GetPackageFAQsParams,
  PackageFAQ,
  UpdatePackageFAQDto,
} from '@/models/packages/package'

const PACKAGE_FAQ_ENDPOINTS = {
  base: '/api/PackageFAQs',
  byId: (id: number) => `/api/PackageFAQs/${id}`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const packageFAQsService = {
  async getAll(
    params?: GetPackageFAQsParams
  ): Promise<ApiResponse<PackageFAQ[]>> {
    const queryParams: Record<string, number> = {}
    if (params?.PageNumber !== undefined) {
      queryParams.PageNumber = params.PageNumber
    }
    if (params?.PageSize !== undefined) {
      queryParams.PageSize = params.PageSize
    }
    if (params?.PackageId !== undefined) {
      queryParams.PackageId = params.PackageId
    }

    const { data } = await apiClient.get<ApiResponse<PackageFAQ[]>>(
      PACKAGE_FAQ_ENDPOINTS.base,
      {
        params: queryParams,
        headers: {
          'Accept-Language': params?.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async getById(
    id: number,
    acceptLanguage = 'en'
  ): Promise<ApiResponse<PackageFAQ>> {
    const { data } = await apiClient.get<ApiResponse<PackageFAQ>>(
      PACKAGE_FAQ_ENDPOINTS.byId(id),
      {
        headers: {
          'Accept-Language': acceptLanguage,
        },
      }
    )
    return ensureSuccess(data)
  },

  async create(
    payload: CreatePackageFAQDto
  ): Promise<ApiResponse<PackageFAQ>> {
    const { data } = await apiClient.post<ApiResponse<PackageFAQ>>(
      PACKAGE_FAQ_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async update({
    id,
    ...body
  }: UpdatePackageFAQDto): Promise<ApiResponse<PackageFAQ>> {
    const { data } = await apiClient.put<ApiResponse<PackageFAQ>>(
      PACKAGE_FAQ_ENDPOINTS.byId(id),
      body
    )
    return ensureSuccess(data)
  },

  async remove(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      PACKAGE_FAQ_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },
}
