import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  CreateProgramDto,
  GetAllProgramsParams,
  GetProgramByIdParams,
  GetProgramByMarkerParams,
  Program,
  ReorderProgramDto,
  UpdateProgramDto,
} from '@/models/programs/program'

const PROGRAM_ENDPOINTS = {
  base: '/api/Programs',
  byId: (id: number) => `/api/Programs/${id}`,
  byMarker: (markerId: string) =>
    `/api/Programs/marker/${encodeURIComponent(markerId)}`,
  reorder: '/api/Programs/reorder',
  deactivate: (id: number) => `/api/Programs/${id}/deactivate`,
  reactivate: (id: number) => `/api/Programs/${id}/reactivate`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

function buildGetAllQueryParams(
  params?: GetAllProgramsParams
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
  if (params.CategoryId !== undefined) {
    queryParams.CategoryId = params.CategoryId
  }
  if (params.includeInactive !== undefined) {
    queryParams.includeInactive = params.includeInactive
  }

  return queryParams
}

export const programsService = {
  async getAll(
    params?: GetAllProgramsParams
  ): Promise<ApiResponse<Program[]>> {
    const { data } = await apiClient.get<ApiResponse<Program[]>>(
      PROGRAM_ENDPOINTS.base,
      {
        params: buildGetAllQueryParams(params),
        headers: {
          'Accept-Language': params?.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async getById(params: GetProgramByIdParams): Promise<ApiResponse<Program>> {
    const { data } = await apiClient.get<ApiResponse<Program>>(
      PROGRAM_ENDPOINTS.byId(params.id),
      {
        headers: {
          'Accept-Language': params.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async getByMarker(
    params: GetProgramByMarkerParams
  ): Promise<ApiResponse<Program>> {
    const { data } = await apiClient.get<ApiResponse<Program>>(
      PROGRAM_ENDPOINTS.byMarker(params.markerId),
      {
        headers: {
          'Accept-Language': params.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async create(payload: CreateProgramDto): Promise<ApiResponse<Program>> {
    const { data } = await apiClient.post<ApiResponse<Program>>(
      PROGRAM_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async update(payload: UpdateProgramDto): Promise<ApiResponse<Program>> {
    const { data } = await apiClient.put<ApiResponse<Program>>(
      PROGRAM_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async reorder({
    id,
    displayOrder,
    acceptLanguage,
  }: ReorderProgramDto): Promise<ApiResponse<Program>> {
    const { data } = await apiClient.put<ApiResponse<Program>>(
      PROGRAM_ENDPOINTS.reorder,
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
      PROGRAM_ENDPOINTS.deactivate(id)
    )
    return ensureSuccess(data)
  },

  async reactivate(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.put<ApiResponse<string>>(
      PROGRAM_ENDPOINTS.reactivate(id)
    )
    return ensureSuccess(data)
  },
}
