'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { reviewProgramsService } from '@/features/reviews/services/reviewProgramsService'
import type {
  ApiResponse,
  GetAdminPackageReviewsParams,
  GetPackageReviewsParams,
  PackageReview,
  PackageReviewAverage,
} from '@/features/reviews/types'
import { reviewKeys } from './reviewKeys'

type ProgramReviewsQueryOptions = Omit<
  UseQueryOptions<
    ApiResponse<PackageReview[]>,
    Error,
    ApiResponse<PackageReview[]>
  >,
  'queryKey' | 'queryFn'
>

type ProgramReviewAverageQueryOptions = Omit<
  UseQueryOptions<
    ApiResponse<PackageReviewAverage>,
    Error,
    ApiResponse<PackageReviewAverage>
  >,
  'queryKey' | 'queryFn'
>

export function useProgramReviews(
  params?: GetPackageReviewsParams,
  options?: ProgramReviewsQueryOptions
) {
  return useQuery({
    queryKey: reviewKeys.programList(params),
    queryFn: () => reviewProgramsService.getAll(params),
    ...options,
  })
}

export function useAdminProgramReviews(
  params?: GetAdminPackageReviewsParams,
  options?: ProgramReviewsQueryOptions
) {
  return useQuery({
    queryKey: reviewKeys.programAdminList(params),
    queryFn: () => reviewProgramsService.getAdmin(params),
    ...options,
  })
}

export function useProgramReviewAverage(
  entityId: number,
  options?: ProgramReviewAverageQueryOptions
) {
  return useQuery({
    queryKey: reviewKeys.programAverage(entityId),
    queryFn: () => reviewProgramsService.getAverage(entityId),
    ...options,
    enabled:
      Number.isFinite(entityId) && entityId > 0 && (options?.enabled ?? true),
  })
}
