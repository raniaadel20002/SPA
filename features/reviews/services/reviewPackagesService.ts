import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  CreatePackageReviewDto,
  GetAdminPackageReviewsParams,
  GetPackageReviewsParams,
  PackageReview,
  PackageReviewAverage,
  UpdatePackageReviewStatusDto,
} from '@/models/reviews/reviewPackage'

const REVIEW_PACKAGE_ENDPOINTS = {
  base: '/api/ReviewPackages',
  admin: '/api/ReviewPackages/admin',
  byId: (id: number) => `/api/ReviewPackages/${id}`,
  status: (id: number) => `/api/ReviewPackages/${id}/status`,
  average: (entityId: number) => `/api/ReviewPackages/${entityId}/average`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const reviewPackagesService = {
  async getAll(
    params?: GetPackageReviewsParams
  ): Promise<ApiResponse<PackageReview[]>> {
    const queryParams: Record<string, number> = {}
    if (params?.PageNumber !== undefined) {
      queryParams.PageNumber = params.PageNumber
    }
    if (params?.PageSize !== undefined) {
      queryParams.PageSize = params.PageSize
    }
    if (params?.EntityId !== undefined) {
      queryParams.EntityId = params.EntityId
    }

    const { data } = await apiClient.get<ApiResponse<PackageReview[]>>(
      REVIEW_PACKAGE_ENDPOINTS.base,
      { params: queryParams }
    )
    return ensureSuccess(data)
  },

  async getAdmin(
    params?: GetAdminPackageReviewsParams
  ): Promise<ApiResponse<PackageReview[]>> {
    const queryParams: Record<string, number> = {}
    if (params?.PageNumber !== undefined) {
      queryParams.PageNumber = params.PageNumber
    }
    if (params?.PageSize !== undefined) {
      queryParams.PageSize = params.PageSize
    }
    if (params?.EntityId !== undefined) {
      queryParams.EntityId = params.EntityId
    }
    if (params?.Status !== undefined) {
      queryParams.Status = params.Status
    }

    const { data } = await apiClient.get<ApiResponse<PackageReview[]>>(
      REVIEW_PACKAGE_ENDPOINTS.admin,
      { params: queryParams }
    )
    return ensureSuccess(data)
  },

  async getById(id: number): Promise<ApiResponse<PackageReview>> {
    const { data } = await apiClient.get<ApiResponse<PackageReview>>(
      REVIEW_PACKAGE_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },

  async create(
    payload: CreatePackageReviewDto
  ): Promise<ApiResponse<PackageReview>> {
    const { data } = await apiClient.post<ApiResponse<PackageReview>>(
      REVIEW_PACKAGE_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async updateStatus({
    id,
    status,
  }: UpdatePackageReviewStatusDto): Promise<ApiResponse<PackageReview>> {
    const { data } = await apiClient.patch<ApiResponse<PackageReview>>(
      REVIEW_PACKAGE_ENDPOINTS.status(id),
      { status }
    )
    return ensureSuccess(data)
  },

  async remove(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      REVIEW_PACKAGE_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },

  async getAverage(
    entityId: number
  ): Promise<ApiResponse<PackageReviewAverage>> {
    const { data } = await apiClient.get<ApiResponse<PackageReviewAverage>>(
      REVIEW_PACKAGE_ENDPOINTS.average(entityId)
    )
    return ensureSuccess(data)
  },
}
