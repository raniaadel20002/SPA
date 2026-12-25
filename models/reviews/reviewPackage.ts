import type { PaginationParams } from '@/models/common/api'

export interface PackageReview {
  id: number
  comment: string
  firstName: string
  lastName: string
  email?: string
  phone?: string
  rate: number
  createdAt: string
  entityType: string
  entityId: number
  status: string
  entityName: string
  description: string
  price: number
  currencyName: string
}

export interface PackageReviewAverage {
  averageRate: number
  totalReviews: number
}

export interface GetPackageReviewsParams extends PaginationParams {
  EntityId?: number
}

export interface GetAdminPackageReviewsParams extends PaginationParams {
  EntityId?: number
  Status?: 0 | 1 | 2
}

export interface CreatePackageReviewDto {
  firstName: string
  lastName: string
  email: string
  phone: string
  entityId: number
  comment: string
  rate: number
}

export interface UpdatePackageReviewStatusDto {
  id: number
  status: string
}
