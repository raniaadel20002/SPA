import type { GetAllWebsiteFAQsParams } from '@/models/faqs/websiteFaq'

export const websiteFaqKeys = {
  all: ['website-faqs'] as const,
  lists: () => [...websiteFaqKeys.all, 'list'] as const,
  list: (params?: GetAllWebsiteFAQsParams) =>
    [...websiteFaqKeys.lists(), params ?? {}] as const,
  details: () => [...websiteFaqKeys.all, 'detail'] as const,
  detail: (id: number, acceptLanguage?: string) =>
    [...websiteFaqKeys.details(), id, acceptLanguage ?? 'en'] as const,
}
