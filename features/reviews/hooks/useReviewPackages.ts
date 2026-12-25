'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { reviewPackagesService } from '@/features/reviews/services/reviewPackagesService'
import type {
  ApiResponse,
  GetAdminPackageReviewsParams,
  GetPackageReviewsParams,
  PackageReview,
  PackageReviewAverage,
} from '@/features/reviews/types'
import { reviewKeys } from './reviewKeys'

type PackageReviewsQueryOptions = Omit<
  UseQueryOptions<
    ApiResponse<PackageReview[]>,
    Error,
    ApiResponse<PackageReview[]>
  >,
  'queryKey' | 'queryFn'
>

type PackageReviewAverageQueryOptions = Omit<
  UseQueryOptions<
    ApiResponse<PackageReviewAverage>,
    Error,
    ApiResponse<PackageReviewAverage>
  >,
  'queryKey' | 'queryFn'
>

export function usePackageReviews(
  params?: GetPackageReviewsParams,
  options?: PackageReviewsQueryOptions
) {
  return useQuery({
    queryKey: reviewKeys.packageList(params),
    queryFn: () => reviewPackagesService.getAll(params),
    ...options,
  })
}

export function useAdminPackageReviews(
  params?: GetAdminPackageReviewsParams,
  options?: PackageReviewsQueryOptions
) {
  return useQuery({
    queryKey: reviewKeys.packageAdminList(params),
    queryFn: () => reviewPackagesService.getAdmin(params),
    ...options,
  })
}

export function usePackageReviewAverage(
  entityId: number,
  options?: PackageReviewAverageQueryOptions
) {
  return useQuery({
    queryKey: reviewKeys.packageAverage(entityId),
    queryFn: () => reviewPackagesService.getAverage(entityId),
    ...options,
    enabled:
      Number.isFinite(entityId) && entityId > 0 && (options?.enabled ?? true),
  })
}
