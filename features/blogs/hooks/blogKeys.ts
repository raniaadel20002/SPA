import type { GetAllBlogsParams } from '@/models/blogs/blog'

export const blogKeys = {
  all: ['blogs'] as const,
  lists: () => [...blogKeys.all, 'list'] as const,
  list: (params?: GetAllBlogsParams) =>
    [...blogKeys.lists(), params ?? {}] as const,
  details: () => [...blogKeys.all, 'detail'] as const,
  detail: (id: number, acceptLanguage?: string) =>
    [...blogKeys.details(), id, acceptLanguage ?? 'en'] as const,
}
