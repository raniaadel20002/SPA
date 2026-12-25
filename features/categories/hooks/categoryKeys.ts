import type { GetAllCategoriesParams } from '@/models/categories/category'

export const categoryKeys = {
  all: ['categories'] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  list: (params?: GetAllCategoriesParams) =>
    [...categoryKeys.lists(), params ?? {}] as const,
  details: () => [...categoryKeys.all, 'detail'] as const,
  detail: (id: number, acceptLanguage?: string) =>
    [...categoryKeys.details(), id, acceptLanguage ?? 'en'] as const,
}
