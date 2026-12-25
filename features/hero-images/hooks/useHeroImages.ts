'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { heroImagesService } from '@/features/hero-images/services/heroImagesService'
import type {
  ApiResponse,
  GetAllHeroImagesParams,
  GetHeroImageByIdParams,
  HeroImage,
} from '@/features/hero-images/types'
import { heroImageKeys } from './heroImageKeys'

type HeroImagesQueryOptions = Omit<
  UseQueryOptions<ApiResponse<HeroImage[]>, Error, ApiResponse<HeroImage[]>>,
  'queryKey' | 'queryFn'
>

type HeroImageByIdQueryOptions = Omit<
  UseQueryOptions<ApiResponse<HeroImage>, Error, ApiResponse<HeroImage>>,
  'queryKey' | 'queryFn'
>

export function useHeroImages(
  params?: GetAllHeroImagesParams,
  options?: HeroImagesQueryOptions
) {
  return useQuery({
    queryKey: heroImageKeys.list(params),
    queryFn: () => heroImagesService.getAll(params),
    ...options,
  })
}

export function useHeroImage(
  params: GetHeroImageByIdParams,
  options?: HeroImageByIdQueryOptions
) {
  return useQuery({
    queryKey: heroImageKeys.detail(params.id, params.acceptLanguage),
    queryFn: () => heroImagesService.getById(params),
    ...options,
    enabled: Boolean(params.id) && (options?.enabled ?? true),
  })
}
