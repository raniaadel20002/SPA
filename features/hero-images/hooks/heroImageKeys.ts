import type { GetAllHeroImagesParams } from '@/models/hero-images/heroImage'

export const heroImageKeys = {
  all: ['hero-images'] as const,
  lists: () => [...heroImageKeys.all, 'list'] as const,
  list: (params?: GetAllHeroImagesParams) =>
    [...heroImageKeys.lists(), params ?? {}] as const,
  details: () => [...heroImageKeys.all, 'detail'] as const,
  detail: (id: string, acceptLanguage?: string) =>
    [...heroImageKeys.details(), id, acceptLanguage ?? 'en'] as const,
}
