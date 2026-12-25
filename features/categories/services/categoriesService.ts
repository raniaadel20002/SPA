import apiClient from '@/clientApi/apiConfig'
import type {
  Category,
  CreateCategoryDto,
  GetAllCategoriesParams,
  GetCategoryByIdParams,
  UpdateCategoryDto,
} from '@/models/categories/category'
import type { ApiResponse } from '@/models/common/api'

const CATEGORY_ENDPOINTS = {
  base: '/api/Categories',
  byId: (id: number) => `/api/Categories/${id}`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const categoriesService = {
  async getAll(
    params?: GetAllCategoriesParams
  ): Promise<ApiResponse<Category[]>> {
    const queryParams: Record<string, number> = {}
    if (params?.pageNumber !== undefined) {
      queryParams.pageNumber = params.pageNumber
    }
    if (params?.pageSize !== undefined) {
      queryParams.pageSize = params.pageSize
    }

    const { data } = await apiClient.get<ApiResponse<Category[]>>(
      CATEGORY_ENDPOINTS.base,
      {
        params: queryParams,
        headers: {
          'Accept-Language': params?.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async getById(params: GetCategoryByIdParams): Promise<ApiResponse<Category>> {
    const { data } = await apiClient.get<ApiResponse<Category>>(
      CATEGORY_ENDPOINTS.byId(params.id),
      {
        headers: {
          'Accept-Language': params.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async create(payload: CreateCategoryDto): Promise<ApiResponse<Category>> {
    const { data } = await apiClient.post<ApiResponse<Category>>(
      CATEGORY_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async update(payload: UpdateCategoryDto): Promise<ApiResponse<Category>> {
    const { data } = await apiClient.put<ApiResponse<Category>>(
      CATEGORY_ENDPOINTS.byId(payload.id),
      payload
    )
    return ensureSuccess(data)
  },

  async remove(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      CATEGORY_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },
}
