export interface GalleryImage {
  id: number
  imageUrl: string
  isFeatured: boolean
}

export interface AddGalleryImageDto {
  imageFile: File | Blob
  isFeatured?: boolean
}
