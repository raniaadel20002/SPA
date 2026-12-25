import type { LocalizedTextFields } from '@/models/common/api'

export interface Category {
  id: number
  name: string
  programCount: number
}

export interface GetAllCategoriesParams {
  pageNumber?: number
  pageSize?: number
  acceptLanguage?: string
}

export interface GetCategoryByIdParams {
  id: number
  acceptLanguage?: string
}

export interface CreateCategoryDto {
  name: LocalizedTextFields
}

export interface UpdateCategoryDto {
  id: number
  name: LocalizedTextFields
}
