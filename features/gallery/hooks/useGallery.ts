'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { galleryService } from '@/features/gallery/services/galleryService'
import type { ApiResponse, GalleryImage } from '@/features/gallery/types'
import { galleryKeys } from './galleryKeys'

type GalleryListQueryOptions = Omit<
  UseQueryOptions<
    ApiResponse<GalleryImage[]>,
    Error,
    ApiResponse<GalleryImage[]>
  >,
  'queryKey' | 'queryFn'
>

type GalleryItemQueryOptions = Omit<
  UseQueryOptions<ApiResponse<GalleryImage>, Error, ApiResponse<GalleryImage>>,
  'queryKey' | 'queryFn'
>

export function useGalleryImages(options?: GalleryListQueryOptions) {
  return useQuery({
    queryKey: galleryKeys.lists(),
    queryFn: () => galleryService.getAllImages(),
    ...options,
  })
}

export function useGalleryImage(id: number, options?: GalleryItemQueryOptions) {
  return useQuery({
    queryKey: galleryKeys.detail(id),
    queryFn: () => galleryService.getImageById(id),
    ...options,
    enabled: Number.isFinite(id) && id > 0 && (options?.enabled ?? true),
  })
}

export function useGalleryImageByUrl(
  imageUrl: string,
  options?: GalleryItemQueryOptions
) {
  return useQuery({
    queryKey: galleryKeys.byUrl(imageUrl),
    queryFn: () => galleryService.getByImageUrl(imageUrl),
    ...options,
    enabled: Boolean(imageUrl?.trim()) && (options?.enabled ?? true),
  })
}
