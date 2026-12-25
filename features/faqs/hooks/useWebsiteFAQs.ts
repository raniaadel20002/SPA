'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { websiteFAQsService } from '@/features/faqs/services/websiteFAQsService'
import type {
  ApiResponse,
  GetAllWebsiteFAQsParams,
  GetWebsiteFAQByIdParams,
  WebsiteFAQ,
} from '@/features/faqs/types'
import { websiteFaqKeys } from './websiteFaqKeys'

type WebsiteFAQsQueryOptions = Omit<
  UseQueryOptions<ApiResponse<WebsiteFAQ[]>, Error, ApiResponse<WebsiteFAQ[]>>,
  'queryKey' | 'queryFn'
>

type WebsiteFAQByIdQueryOptions = Omit<
  UseQueryOptions<ApiResponse<WebsiteFAQ>, Error, ApiResponse<WebsiteFAQ>>,
  'queryKey' | 'queryFn'
>

export function useWebsiteFAQs(
  params?: GetAllWebsiteFAQsParams,
  options?: WebsiteFAQsQueryOptions
) {
  return useQuery({
    queryKey: websiteFaqKeys.list(params),
    queryFn: () => websiteFAQsService.getAll(params),
    ...options,
  })
}

export function useWebsiteFAQ(
  params: GetWebsiteFAQByIdParams,
  options?: WebsiteFAQByIdQueryOptions
) {
  return useQuery({
    queryKey: websiteFaqKeys.detail(params.id, params.acceptLanguage),
    queryFn: () => websiteFAQsService.getById(params),
    ...options,
    enabled:
      Number.isFinite(params.id) && params.id > 0 && (options?.enabled ?? true),
  })
}
