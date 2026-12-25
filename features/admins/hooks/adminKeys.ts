import type { GetAllAdminsParams } from '@/models/admins/admin'

export const adminKeys = {
  all: ['admins'] as const,
  lists: () => [...adminKeys.all, 'list'] as const,
  list: (params?: GetAllAdminsParams) =>
    [...adminKeys.lists(), params ?? {}] as const,
  details: () => [...adminKeys.all, 'detail'] as const,
  detail: (id: number) => [...adminKeys.details(), id] as const,
}
