import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse, LocalizedTextFields } from '@/models/common/api'
import type {
  CreateHeroImageDto,
  GetAllHeroImagesParams,
  GetHeroImageByIdParams,
  HeroImage,
  ReorderHeroImagesDto,
  UpdateHeroImageDto,
} from '@/models/hero-images/heroImage'

const HERO_IMAGE_ENDPOINTS = {
  getAll: '/api/HeroImage/GetAll',
  getById: (id: string) => `/api/HeroImage/GetById/${encodeURIComponent(id)}`,
  create: '/api/HeroImage/Create',
  update: '/api/HeroImage/Update',
  reorder: '/api/HeroImage/Reorder',
  delete: (id: string) => `/api/HeroImage/Delete/${encodeURIComponent(id)}`,
} as const

const LOCALIZED_KEYS: ReadonlyArray<{
  field: keyof LocalizedTextFields
  suffix: string
}> = [
  { field: 'en', suffix: 'En' },
  { field: 'fr', suffix: 'Fr' },
  { field: 'ru', suffix: 'Ru' },
  { field: 'ro', suffix: 'Ro' },
  { field: 'pl', suffix: 'Pl' },
]

function appendLocalizedGroup(
  formData: FormData,
  prefix: 'Title' | 'Description',
  values?: LocalizedTextFields
): void {
  if (!values) return
  for (const { field, suffix } of LOCALIZED_KEYS) {
    const value = values[field]
    if (value !== undefined) {
      formData.append(`${prefix}.${suffix}`, value)
    }
  }
}

function buildHeroImageFormData(
  payload: CreateHeroImageDto | UpdateHeroImageDto
): FormData {
  const formData = new FormData()

  if ('id' in payload) {
    formData.append('Id', payload.id)
  }

  appendLocalizedGroup(formData, 'Title', payload.title)
  appendLocalizedGroup(formData, 'Description', payload.description)
  formData.append('DisplayOrder', String(payload.displayOrder))

  if (payload.imageFile !== undefined) {
    formData.append('ImageFile', payload.imageFile)
  }

  return formData
}

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const heroImagesService = {
  async getAll(
    params?: GetAllHeroImagesParams
  ): Promise<ApiResponse<HeroImage[]>> {
    const queryParams: Record<string, number> = {}
    if (params?.PageNumber !== undefined) {
      queryParams.PageNumber = params.PageNumber
    }
    if (params?.PageSize !== undefined) {
      queryParams.PageSize = params.PageSize
    }

    const { data } = await apiClient.get<ApiResponse<HeroImage[]>>(
      HERO_IMAGE_ENDPOINTS.getAll,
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
    params: GetHeroImageByIdParams
  ): Promise<ApiResponse<HeroImage>> {
    const { data } = await apiClient.get<ApiResponse<HeroImage>>(
      HERO_IMAGE_ENDPOINTS.getById(params.id),
      {
        headers: {
          'Accept-Language': params.acceptLanguage ?? 'en',
        },
      }
    )
    return ensureSuccess(data)
  },

  async create(payload: CreateHeroImageDto): Promise<ApiResponse<HeroImage>> {
    const formData = buildHeroImageFormData(payload)
    const { data } = await apiClient.post<ApiResponse<HeroImage>>(
      HERO_IMAGE_ENDPOINTS.create,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return ensureSuccess(data)
  },

  async update(payload: UpdateHeroImageDto): Promise<ApiResponse<HeroImage>> {
    const formData = buildHeroImageFormData(payload)
    const { data } = await apiClient.put<ApiResponse<HeroImage>>(
      HERO_IMAGE_ENDPOINTS.update,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return ensureSuccess(data)
  },

  async reorder(payload: ReorderHeroImagesDto): Promise<ApiResponse<string>> {
    const { data } = await apiClient.put<ApiResponse<string>>(
      HERO_IMAGE_ENDPOINTS.reorder,
      payload
    )
    return ensureSuccess(data)
  },

  async delete(id: string): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      HERO_IMAGE_ENDPOINTS.delete(id)
    )
    return ensureSuccess(data)
  },
}
