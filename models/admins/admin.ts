import type { PaginationParams } from '@/models/common/api'

export interface Admin {
  id: number
  firstName: string
  lastName: string
  email: string
  role: string
  phone: string
  nationality: string
  notes: string
  createdAt: string
}

export type GetAllAdminsParams = PaginationParams

export interface CreateAdminDto {
  firstName: string
  lastName: string
  email: string
  phone: string
  nationality: string
  password: string
  notes: string
}

export interface UpdateAdminDto {
  id: number
  firstName: string
  lastName: string
  phone: string
}
