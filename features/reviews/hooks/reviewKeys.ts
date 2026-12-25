import type {
  GetAdminPackageReviewsParams,
  GetPackageReviewsParams,
} from '@/models/reviews/reviewPackage'

export const reviewKeys = {
  all: ['reviews'] as const,
  packageLists: () => [...reviewKeys.all, 'packages', 'list'] as const,
  packageList: (params?: GetPackageReviewsParams) =>
    [...reviewKeys.packageLists(), params ?? {}] as const,
  packageAdminLists: () => [...reviewKeys.all, 'packages', 'admin'] as const,
  packageAdminList: (params?: GetAdminPackageReviewsParams) =>
    [...reviewKeys.packageAdminLists(), params ?? {}] as const,
  packageDetail: (id: number) =>
    [...reviewKeys.all, 'packages', 'detail', id] as const,
  packageAverage: (entityId: number) =>
    [...reviewKeys.all, 'packages', 'average', entityId] as const,
}
