import type { LocalizedTextFields, PaginationParams } from '@/models/common/api'

export interface BlogSection {
  id: number
  sectionNumber: number
  title: string
  content: string
  imageUrl: string
  blogId: number
}

export interface Blog {
  id: number
  title: string
  content: string
  imageUrl: string
  blogSections: BlogSection[]
}

export interface GetAllBlogsParams extends PaginationParams {
  acceptLanguage?: string
}

export interface GetBlogByIdParams {
  id: number
  acceptLanguage?: string
}

export interface CreateBlogSectionDto {
  sectionNumber: number
  title: LocalizedTextFields
  content: LocalizedTextFields
}

export interface CreateBlogDto {
  title: LocalizedTextFields
  content: LocalizedTextFields
  blogSections: CreateBlogSectionDto[]
}

export interface UpdateBlogSectionDto {
  id: number
  title: LocalizedTextFields
  sectionNumber: number
  content: LocalizedTextFields
}

export interface UpdateBlogDto {
  id: number
  title: LocalizedTextFields
  content: LocalizedTextFields
  blogSections: UpdateBlogSectionDto[]
}

export interface UploadBlogImageDto {
  blogId: number
  file: File | Blob
}

export interface UploadBlogSectionImageDto {
  blogId: number
  sectionId: number
  file: File | Blob
}
