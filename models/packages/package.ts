import type { LocalizedTextFields, PaginationParams } from '@/models/common/api'

export interface PackageMediaImage {
  id: number
  imageUrl: string
  isPrimary: boolean
}

export interface PackageProgram {
  id: number
  markerID: string
  name: string
  description: string
  icon?: string | null
  timeFrom: string
  price: number
  durationValueMinutes?: string
  currencyName: string
  isActive: boolean
  createdBy: string
  createdAt: string
  averageRating?: number
  totalReviews?: number
  categoryId?: number
  categoryName?: string
  highlights: string[]
  includes: string[]
  excludes: string[]
  images: PackageMediaImage[]
}

export interface Package {
  id: number
  name: string
  description: string
  price: number
  priceAfterDiscount: number
  currencyName: string
  isActive: boolean
  displayOrder: number
  createdBy: string
  createdAt: string
  primaryImage: string
  images: PackageMediaImage[]
  programs: PackageProgram[]
}

export interface GetAllPackagesParams extends PaginationParams {
  MinPrice?: number
  MaxPrice?: number
  SearchItem?: string
  includeInactive?: boolean
  acceptLanguage?: string
}

export interface GetPackageByIdParams {
  id: number
  acceptLanguage?: string
}

export interface CreatePackageDto {
  name: LocalizedTextFields
  description: LocalizedTextFields
  priceAfterDiscount: number
  displayOrder?: number | null
  programIds: number[]
}

export interface UpdatePackageDto {
  id: number
  name: LocalizedTextFields
  description: LocalizedTextFields
  priceAfterDiscount: number
  displayOrder?: number | null
  programIds: number[]
}

export interface ReorderPackageDto {
  id: number
  displayOrder: number
  acceptLanguage?: string
}

export interface UploadedPackageImage {
  id: number
  imageUrl: string
}

export interface UploadPackageImagesDto {
  id: number
  images: File[]
}

export interface DeletePackageImageDto {
  id: number
  imageId: number
}

export interface SetPrimaryPackageImageDto {
  id: number
  imageId: number
}

export interface PackageFAQ {
  id: number
  entityType: string
  entityId: number
  text: string
  answer: string
  createdAt: string
}

export interface GetPackageFAQsParams extends PaginationParams {
  PackageId?: number
  acceptLanguage?: string
}

export interface CreatePackageFAQDto {
  packageId: number
  text: LocalizedTextFields
  answer: LocalizedTextFields
}

export interface UpdatePackageFAQDto {
  id: number
  text: LocalizedTextFields
  answer: LocalizedTextFields
}
