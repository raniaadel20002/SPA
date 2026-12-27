'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { useResolveEntityIdBySlug } from '@/features/common/hooks/useResolveEntityIdBySlug'
import { packageFAQsService } from '@/features/packages/services/packageFAQsService'
import { packagesService } from '@/features/packages/services/packagesService'
import type {
  ApiResponse,
  GetAllPackagesParams,
  GetPackageByIdParams,
  GetPackageFAQsParams,
  Package,
  PackageFAQ,
} from '@/features/packages/types'
import { normalizeLocale } from '@/shared/i18n'
import { packageKeys } from './packageKeys'

type PackagesQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Package[]>, Error, ApiResponse<Package[]>>,
  'queryKey' | 'queryFn'
>

type PackageByIdQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Package>, Error, ApiResponse<Package>>,
  'queryKey' | 'queryFn'
>

type PackageFAQsQueryOptions = Omit<
  UseQueryOptions<ApiResponse<PackageFAQ[]>, Error, ApiResponse<PackageFAQ[]>>,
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
    enabled:
      Number.isFinite(params.id) &&
      params.id > 0 &&
      (options?.enabled ?? true),
  })
}

export function usePackageFAQs(
  params?: GetPackageFAQsParams,
  options?: PackageFAQsQueryOptions
) {
  return useQuery({
    queryKey: packageKeys.faqs(params),
    queryFn: () => packageFAQsService.getAll(params),
    ...options,
  })
}

export function useResolvePackageIdBySlug(
  slug: string,
  acceptLanguage?: string
) {
  const activeLocale = normalizeLocale(acceptLanguage)

  return useResolveEntityIdBySlug<Package>({
    slug,
    activeLocale,
    getQueryKey: (locale) =>
      packageKeys.list({
        PageNumber: 1,
        PageSize: 100,
        includeInactive: false,
        acceptLanguage: locale,
      }),
    fetchList: (locale) =>
      packagesService.getAll({
        PageNumber: 1,
        PageSize: 100,
        includeInactive: false,
        acceptLanguage: locale,
      }),
    getLabel: (item) => item.name,
  })
}
