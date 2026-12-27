import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  CreatePackageDto,
  GetAllPackagesParams,
  GetPackageByIdParams,
  Package,
  ReorderPackageDto,
  UpdatePackageDto,
} from '@/models/packages/package'

const PACKAGE_ENDPOINTS = {
  base: '/api/Packages',
  byId: (id: number) => `/api/Packages/${id}`,
  reorder: '/api/Packages/reorder',
  deactivate: (id: number) => `/api/Packages/${id}/deactivate`,
  reactivate: (id: number) => `/api/Packages/${id}/reactivate`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

function buildGetAllQueryParams(
  params?: GetAllPackagesParams
): Record<string, string | number | boolean> {
  const queryParams: Record<string, string | number | boolean> = {}
  if (!params) return queryParams

  if (params.PageNumber !== undefined) {
    queryParams.PageNumber = params.PageNumber
  }
  if (params.PageSize !== undefined) {
    queryParams.PageSize = params.PageSize
  }
  if (params.MinPrice !== undefined) {
    queryParams.MinPrice = params.MinPrice
  }
  if (params.MaxPrice !== undefined) {
    queryParams.MaxPrice = params.MaxPrice
  }
  if (params.SearchItem !== undefined && params.SearchItem.trim() !== '') {
    queryParams.SearchItem = params.SearchItem
  }
  if (params.includeInactive !== undefined) {
    queryParams.includeInactive = params.includeInactive
  }

  return queryParams
}

export const packagesService = {
  async getAll(
    params?: GetAllPackagesParams
  ): Promise<ApiResponse<Package[]>> {
    const { data } = await apiClient.get<ApiResponse<Package[]>>(
      PACKAGE_ENDPOINTS.base,
      {
        params: buildGetAllQueryParams(params),
        headers: {
          'Accept-Language': params?.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async getById(params: GetPackageByIdParams): Promise<ApiResponse<Package>> {
    const { data } = await apiClient.get<ApiResponse<Package>>(
      PACKAGE_ENDPOINTS.byId(params.id),
      {
        headers: {
          'Accept-Language': params.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async create(payload: CreatePackageDto): Promise<ApiResponse<Package>> {
    const { data } = await apiClient.post<ApiResponse<Package>>(
      PACKAGE_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async update({
    id,
    ...body
  }: UpdatePackageDto): Promise<ApiResponse<Package>> {
    const { data } = await apiClient.put<ApiResponse<Package>>(
      PACKAGE_ENDPOINTS.byId(id),
      body
    )
    return ensureSuccess(data)
  },

  async reorder({
    id,
    displayOrder,
    acceptLanguage,
  }: ReorderPackageDto): Promise<ApiResponse<Package>> {
    const { data } = await apiClient.put<ApiResponse<Package>>(
      PACKAGE_ENDPOINTS.reorder,
      { id, displayOrder },
      {
        headers: {
          'Accept-Language': acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async deactivate(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      PACKAGE_ENDPOINTS.deactivate(id)
    )
    return ensureSuccess(data)
  },

  async reactivate(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.put<ApiResponse<string>>(
      PACKAGE_ENDPOINTS.reactivate(id)
    )
    return ensureSuccess(data)
  },
}
