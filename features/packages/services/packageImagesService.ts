import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  DeletePackageImageDto,
  SetPrimaryPackageImageDto,
  UploadPackageImagesDto,
  UploadedPackageImage,
} from '@/models/packages/package'

const PACKAGE_IMAGE_ENDPOINTS = {
  upload: (id: number) => `/api/Packages/${id}/image`,
  remove: (id: number, imageId: number) =>
    `/api/Packages/${id}/image/${imageId}`,
  setPrimary: (id: number, imageId: number) =>
    `/api/Packages/${id}/image/${imageId}/set-primary`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const packageImagesService = {
  async uploadImages({
    id,
    images,
  }: UploadPackageImagesDto): Promise<ApiResponse<UploadedPackageImage[]>> {
    const formData = new FormData()
    for (const file of images) {
      formData.append('Images', file)
    }

    const { data } = await apiClient.post<ApiResponse<UploadedPackageImage[]>>(
      PACKAGE_IMAGE_ENDPOINTS.upload(id),
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return ensureSuccess(data)
  },

  async deleteImage({
    id,
    imageId,
  }: DeletePackageImageDto): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      PACKAGE_IMAGE_ENDPOINTS.remove(id, imageId)
    )
    return ensureSuccess(data)
  },

  async setPrimaryImage({
    id,
    imageId,
  }: SetPrimaryPackageImageDto): Promise<ApiResponse<string>> {
    const { data } = await apiClient.patch<ApiResponse<string>>(
      PACKAGE_IMAGE_ENDPOINTS.setPrimary(id, imageId)
    )
    return ensureSuccess(data)
  },
}
