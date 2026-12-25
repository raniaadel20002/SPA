export const galleryKeys = {
  all: ['gallery'] as const,
  lists: () => [...galleryKeys.all, 'list'] as const,
  details: () => [...galleryKeys.all, 'detail'] as const,
  detail: (id: number) => [...galleryKeys.details(), id] as const,
  byUrl: (imageUrl: string) =>
    [...galleryKeys.details(), 'url', imageUrl] as const,
}
