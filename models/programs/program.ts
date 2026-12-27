import type { LocalizedTextFields, PaginationParams } from '@/models/common/api'

export interface ProgramImage {
  id: number
  imageUrl: string
  isPrimary?: boolean
}

export interface Program {
  id: number
  markerID: string
  name: string
  description: string
  icon: string | null
  timeFrom: string
  price: number
  durationValueMinutes: string
  currencyName: string
  isActive: boolean
  displayOrder: number
  createdBy: string
  createdAt: string
  averageRating: number
  totalReviews: number
  categoryId: number
  categoryName: string
  highlights: string[]
  includes: string[]
  excludes: string[]
  images: ProgramImage[]
}

export interface GetAllProgramsParams extends PaginationParams {
  MinPrice?: number
  MaxPrice?: number
  SearchItem?: string
  CategoryId?: number
  includeInactive?: boolean
  acceptLanguage?: string
}

export interface GetProgramByIdParams {
  id: number
  acceptLanguage?: string
}

export interface GetProgramByMarkerParams {
  markerId: string
  acceptLanguage?: string
}

export interface CreateProgramDto {
  name: LocalizedTextFields
  description: LocalizedTextFields
  icon: string
  timeFrom: string
  price: number
  durationValueMinutes: string
  categoryId: number
  displayOrder?: number | null
  highlights: LocalizedTextFields[]
  includes: LocalizedTextFields[]
  excludes: LocalizedTextFields[]
}

export interface UpdateProgramDto extends CreateProgramDto {
  id: number
}

export interface ReorderProgramDto {
  id: number
  displayOrder: number
  acceptLanguage?: string
}

export interface UploadProgramImagesDto {
  id: number
  images: Array<File | Blob>
}

export interface ProgramImageActionParams {
  id: number
  imageId: number
}

export interface ProgramFAQ {
  id: number
  entityType: string
  entityId: number
  text: string
  answer: string
  createdAt: string
}

export interface GetProgramFAQsParams extends PaginationParams {
  ProgramId?: number
  acceptLanguage?: string
}

export interface CreateProgramFAQDto {
  programId: number
  text: LocalizedTextFields
  answer: LocalizedTextFields
}

export interface UpdateProgramFAQDto {
  id: number
  text: LocalizedTextFields
  answer: LocalizedTextFields
}
