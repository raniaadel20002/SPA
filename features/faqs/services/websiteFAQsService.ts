import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  CreateWebsiteFAQDto,
  GetAllWebsiteFAQsParams,
  GetWebsiteFAQByIdParams,
  UpdateWebsiteFAQDto,
  WebsiteFAQ,
} from '@/models/faqs/websiteFaq'

const WEBSITE_FAQ_ENDPOINTS = {
  base: '/api/WebsiteFAQs',
  byId: (id: number) => `/api/WebsiteFAQs/${id}`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const websiteFAQsService = {
  async getAll(
    params?: GetAllWebsiteFAQsParams
  ): Promise<ApiResponse<WebsiteFAQ[]>> {
    const queryParams: Record<string, number> = {}
    if (params?.PageNumber !== undefined) {
      queryParams.PageNumber = params.PageNumber
    }
    if (params?.PageSize !== undefined) {
      queryParams.PageSize = params.PageSize
    }

    const { data } = await apiClient.get<ApiResponse<WebsiteFAQ[]>>(
      WEBSITE_FAQ_ENDPOINTS.base,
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
    params: GetWebsiteFAQByIdParams
  ): Promise<ApiResponse<WebsiteFAQ>> {
    const { data } = await apiClient.get<ApiResponse<WebsiteFAQ>>(
      WEBSITE_FAQ_ENDPOINTS.byId(params.id),
      {
        headers: {
          'Accept-Language': params.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async create(payload: CreateWebsiteFAQDto): Promise<ApiResponse<WebsiteFAQ>> {
    const { data } = await apiClient.post<ApiResponse<WebsiteFAQ>>(
      WEBSITE_FAQ_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async update({
    id,
    ...body
  }: UpdateWebsiteFAQDto): Promise<ApiResponse<WebsiteFAQ>> {
    const { data } = await apiClient.put<ApiResponse<WebsiteFAQ>>(
      WEBSITE_FAQ_ENDPOINTS.byId(id),
      body
    )
    return ensureSuccess(data)
  },

  async remove(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      WEBSITE_FAQ_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },
}
