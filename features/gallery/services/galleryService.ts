import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  AddGalleryImageDto,
  GalleryImage,
} from '@/models/gallery/galleryImage'

const GALLERY_ENDPOINTS = {
  getAll: '/api/Gallery/GetAllImages',
  getById: (id: number) => `/api/Gallery/GetImageById/${id}`,
  getByImageUrl: '/api/Gallery/GetByImageUrl',
  add: '/api/Gallery/AddImage',
  delete: (id: number) => `/api/Gallery/DeleteImage/${id}`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const galleryService = {
  async getAllImages(): Promise<ApiResponse<GalleryImage[]>> {
    const { data } = await apiClient.get<ApiResponse<GalleryImage[]>>(
      GALLERY_ENDPOINTS.getAll
    )
    return ensureSuccess(data)
  },

  async getImageById(id: number): Promise<ApiResponse<GalleryImage>> {
    const { data } = await apiClient.get<ApiResponse<GalleryImage>>(
      GALLERY_ENDPOINTS.getById(id)
    )
    return ensureSuccess(data)
  },

  async getByImageUrl(imageUrl: string): Promise<ApiResponse<GalleryImage>> {
    const { data } = await apiClient.get<ApiResponse<GalleryImage>>(
      GALLERY_ENDPOINTS.getByImageUrl,
      {
        params: { imageUrl },
      }
    )
    return ensureSuccess(data)
  },

  async addImage(
    payload: AddGalleryImageDto
  ): Promise<ApiResponse<GalleryImage>> {
    const formData = new FormData()
    formData.append('ImageFile', payload.imageFile)
    if (payload.isFeatured !== undefined) {
      formData.append('IsFeatured', String(payload.isFeatured))
    }

    const { data } = await apiClient.post<ApiResponse<GalleryImage>>(
      GALLERY_ENDPOINTS.add,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return ensureSuccess(data)
  },

  async deleteImage(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      GALLERY_ENDPOINTS.delete(id)
    )
    return ensureSuccess(data)
  },
}
