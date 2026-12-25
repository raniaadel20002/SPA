'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { packagesService } from '@/features/packages/services/packagesService'
import type {
  ApiResponse,
  GetAllPackagesParams,
  GetPackageByIdParams,
  Package,
} from '@/features/packages/types'
import { packageKeys } from './packageKeys'

type PackagesQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Package[]>, Error, ApiResponse<Package[]>>,
  'queryKey' | 'queryFn'
>

type PackageByIdQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Package>, Error, ApiResponse<Package>>,
  'queryKey' | 'queryFn'
>

export function usePackages(
  params?: GetAllPackagesParams,
  options?: PackagesQueryOptions
) {
  return useQuery({
    queryKey: packageKeys.list(params),
    queryFn: () => packagesService.getAll(params),
    ...options,
  })
}

export function usePackage(
  params: GetPackageByIdParams,
  options?: PackageByIdQueryOptions
) {
  return useQuery({
    queryKey: packageKeys.detail(params.id, params.acceptLanguage),
    queryFn: () => packagesService.getById(params),
    ...options,
    enabled: Number.isFinite(params.id) && params.id > 0 && (options?.enabled ?? true),
  })
}
