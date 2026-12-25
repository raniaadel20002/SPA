import apiClient from '@/clientApi/apiConfig'
import type { ApiResponse } from '@/models/common/api'
import type {
  ProgramImage,
  ProgramImageActionParams,
  UploadProgramImagesDto,
} from '@/models/programs/program'

const PROGRAM_IMAGE_ENDPOINTS = {
  upload: (id: number) => `/api/Programs/${id}/image`,
  remove: (id: number, imageId: number) =>
    `/api/Programs/${id}/image/${imageId}`,
  setPrimary: (id: number, imageId: number) =>
    `/api/Programs/${id}/image/${imageId}/set-primary`,
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

export const programImagesService = {
  async upload({
    id,
    images,
  }: UploadProgramImagesDto): Promise<ApiResponse<ProgramImage[]>> {
    const formData = new FormData()
    for (const file of images) {
      formData.append('Images', file)
    }

    const { data } = await apiClient.post<ApiResponse<ProgramImage[]>>(
      PROGRAM_IMAGE_ENDPOINTS.upload(id),
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    )
    return ensureSuccess(data)
  },

  async remove({
    id,
    imageId,
  }: ProgramImageActionParams): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      PROGRAM_IMAGE_ENDPOINTS.remove(id, imageId)
    )
    return ensureSuccess(data)
  },

  async setPrimary({
    id,
    imageId,
  }: ProgramImageActionParams): Promise<ApiResponse<string>> {
    const { data } = await apiClient.put<ApiResponse<string>>(
      PROGRAM_IMAGE_ENDPOINTS.setPrimary(id, imageId)
    )
    return ensureSuccess(data)
  },
}
