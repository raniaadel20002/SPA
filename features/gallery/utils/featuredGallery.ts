import type { GalleryImage } from '@/models/gallery/galleryImage'

export const MAX_FEATURED_GALLERY_IMAGES = 5

export const FEATURED_GALLERY_LIMIT_MESSAGE =
  'Home page supports a maximum of 5 featured images.'

export function countFeaturedGalleryImages(
  images: readonly GalleryImage[] | undefined
): number {
  if (!images || images.length === 0) return 0
  return images.filter((item) => item.isFeatured === true).length
}
