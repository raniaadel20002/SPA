'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { adminsService } from '@/features/admins/services/adminsService'
import type {
  Admin,
  ApiResponse,
  GetAllAdminsParams,
} from '@/features/admins/types'
import { adminKeys } from './adminKeys'

type AdminsQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Admin[]>, Error, ApiResponse<Admin[]>>,
  'queryKey' | 'queryFn'
>

type AdminByIdQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Admin>, Error, ApiResponse<Admin>>,
  'queryKey' | 'queryFn'
>

export function useAdmins(
  params?: GetAllAdminsParams,
  options?: AdminsQueryOptions
) {
  return useQuery({
    queryKey: adminKeys.list(params),
    queryFn: () => adminsService.getAll(params),
    ...options,
  })
}

export function useAdmin(id: number, options?: AdminByIdQueryOptions) {
  return useQuery({
    queryKey: adminKeys.detail(id),
    queryFn: () => adminsService.getById(id),
    ...options,
    enabled: Number.isFinite(id) && id > 0 && (options?.enabled ?? true),
  })
}
