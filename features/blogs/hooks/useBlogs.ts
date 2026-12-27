'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { useResolveEntityIdBySlug } from '@/features/common/hooks/useResolveEntityIdBySlug'
import { blogsService } from '@/features/blogs/services/blogsService'
import type {
  ApiResponse,
  Blog,
  GetAllBlogsParams,
  GetBlogByIdParams,
} from '@/features/blogs/types'
import { normalizeLocale } from '@/shared/i18n'
import { blogKeys } from './blogKeys'

type BlogsQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Blog[]>, Error, ApiResponse<Blog[]>>,
  'queryKey' | 'queryFn'
>

type BlogByIdQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Blog>, Error, ApiResponse<Blog>>,
  'queryKey' | 'queryFn'
>

export function useBlogs(
  params?: GetAllBlogsParams,
  options?: BlogsQueryOptions
) {
  return useQuery({
    queryKey: blogKeys.list(params),
    queryFn: () => blogsService.getAll(params),
    ...options,
  })
}

export function useBlog(
  params: GetBlogByIdParams,
  options?: BlogByIdQueryOptions
) {
  return useQuery({
    queryKey: blogKeys.detail(params.id, params.acceptLanguage),
    queryFn: () => blogsService.getById(params),
    ...options,
    enabled:
      Number.isFinite(params.id) && params.id > 0 && (options?.enabled ?? true),
  })
}

export function useResolveBlogIdBySlug(
  slug: string,
  acceptLanguage?: string
) {
  const activeLocale = normalizeLocale(acceptLanguage)

  return useResolveEntityIdBySlug<Blog>({
    slug,
    activeLocale,
    getQueryKey: (locale) =>
      blogKeys.list({
        PageNumber: 1,
        PageSize: 100,
        acceptLanguage: locale,
      }),
    fetchList: (locale) =>
      blogsService.getAll({
        PageNumber: 1,
        PageSize: 100,
        acceptLanguage: locale,
      }),
    getLabel: (item) => item.title,
  })
}
