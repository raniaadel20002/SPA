import type { LocalizedTextFields, PaginationParams } from '@/models/common/api'

export interface HeroImage {
  id: string
  title: string
  description: string
  imageUrl: string
  displayOrder: number
  createdAt: string
}

export interface GetAllHeroImagesParams extends PaginationParams {
  acceptLanguage?: string
}

export interface GetHeroImageByIdParams {
  id: string
  acceptLanguage?: string
}

export interface CreateHeroImageDto {
  title?: LocalizedTextFields
  description?: LocalizedTextFields
  displayOrder: number
  imageFile: File | Blob
}

export interface UpdateHeroImageDto {
  id: string
  title?: LocalizedTextFields
  description?: LocalizedTextFields
  displayOrder: number
  imageFile?: File | Blob
}

export interface HeroImageOrderItem {
  imageId: string
  record: number
}

export interface ReorderHeroImagesDto {
  imageOrders: HeroImageOrderItem[]
}
