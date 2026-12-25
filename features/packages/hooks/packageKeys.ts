import type {
  GetAllPackagesParams,
  GetPackageFAQsParams,
} from '@/models/packages/package'

export const packageKeys = {
  all: ['packages'] as const,
  lists: () => [...packageKeys.all, 'list'] as const,
  list: (params?: GetAllPackagesParams) =>
    [...packageKeys.lists(), params ?? {}] as const,
  details: () => [...packageKeys.all, 'detail'] as const,
  detail: (id: number, acceptLanguage?: string) =>
    [...packageKeys.details(), id, acceptLanguage ?? 'en'] as const,
  faqs: (params?: GetPackageFAQsParams) =>
    [...packageKeys.all, 'faqs', params ?? {}] as const,
}
