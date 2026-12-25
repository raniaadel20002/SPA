import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  CreateProgramFAQDto,
  GetProgramFAQsParams,
  ProgramFAQ,
  UpdateProgramFAQDto,
} from '@/models/programs/program'

const PROGRAM_FAQ_ENDPOINTS = {
  base: '/api/ProgramFAQs',
  byId: (id: number) => `/api/ProgramFAQs/${id}`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const programFAQsService = {
  async getAll(
    params?: GetProgramFAQsParams
  ): Promise<ApiResponse<ProgramFAQ[]>> {
    const queryParams: Record<string, number> = {}
    if (params?.PageNumber !== undefined) {
      queryParams.PageNumber = params.PageNumber
    }
    if (params?.PageSize !== undefined) {
      queryParams.PageSize = params.PageSize
    }
    if (params?.ProgramId !== undefined) {
      queryParams.ProgramId = params.ProgramId
    }

    const { data } = await apiClient.get<ApiResponse<ProgramFAQ[]>>(
      PROGRAM_FAQ_ENDPOINTS.base,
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
  ): Promise<ApiResponse<ProgramFAQ>> {
    const { data } = await apiClient.get<ApiResponse<ProgramFAQ>>(
      PROGRAM_FAQ_ENDPOINTS.byId(id),
      {
        headers: {
          'Accept-Language': acceptLanguage,
        },
      }
    )
    return ensureSuccess(data)
  },

  async create(
    payload: CreateProgramFAQDto
  ): Promise<ApiResponse<ProgramFAQ>> {
    const { data } = await apiClient.post<ApiResponse<ProgramFAQ>>(
      PROGRAM_FAQ_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async update({
    id,
    ...body
  }: UpdateProgramFAQDto): Promise<ApiResponse<ProgramFAQ>> {
    const { data } = await apiClient.put<ApiResponse<ProgramFAQ>>(
      PROGRAM_FAQ_ENDPOINTS.byId(id),
      body
    )
    return ensureSuccess(data)
  },

  async remove(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      PROGRAM_FAQ_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },
}
