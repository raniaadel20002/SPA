import type { LocalizedTextFields, PaginationParams } from '@/models/common/api'

export interface WebsiteFAQ {
  id: number
  entityType: string
  entityId: number
  text: string
  answer: string
  createdAt: string
}

export interface GetAllWebsiteFAQsParams extends PaginationParams {
  acceptLanguage?: string
}

export interface GetWebsiteFAQByIdParams {
  id: number
  acceptLanguage?: string
}

export interface CreateWebsiteFAQDto {
  text: LocalizedTextFields
  answer: LocalizedTextFields
}

export interface UpdateWebsiteFAQDto {
  id: number
  text: LocalizedTextFields
  answer: LocalizedTextFields
}
