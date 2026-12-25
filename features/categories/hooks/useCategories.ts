'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { categoriesService } from '@/features/categories/services/categoriesService'
import type {
  ApiResponse,
  Category,
  GetAllCategoriesParams,
  GetCategoryByIdParams,
} from '@/features/categories/types'
import { categoryKeys } from './categoryKeys'

type CategoriesQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Category[]>, Error, ApiResponse<Category[]>>,
  'queryKey' | 'queryFn'
>

type CategoryByIdQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Category>, Error, ApiResponse<Category>>,
  'queryKey' | 'queryFn'
>

export function useCategories(
  params?: GetAllCategoriesParams,
  options?: CategoriesQueryOptions
) {
  return useQuery({
    queryKey: categoryKeys.list(params),
    queryFn: () => categoriesService.getAll(params),
    ...options,
  })
}

export function useCategory(
  params: GetCategoryByIdParams,
  options?: CategoryByIdQueryOptions
) {
  return useQuery({
    queryKey: categoryKeys.detail(params.id, params.acceptLanguage),
    queryFn: () => categoriesService.getById(params),
    ...options,
    enabled:
      Number.isFinite(params.id) && params.id > 0 && (options?.enabled ?? true),
  })
}
