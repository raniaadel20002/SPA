import type {
  GetAllProgramsParams,
  GetProgramFAQsParams,
} from '@/models/programs/program'

export const programKeys = {
  all: ['programs'] as const,
  lists: () => [...programKeys.all, 'list'] as const,
  list: (params?: GetAllProgramsParams) =>
    [...programKeys.lists(), params ?? {}] as const,
  details: () => [...programKeys.all, 'detail'] as const,
  detail: (id: number, acceptLanguage?: string) =>
    [...programKeys.details(), id, acceptLanguage ?? 'en'] as const,
  marker: (markerId: string, acceptLanguage?: string) =>
    [
      ...programKeys.details(),
      'marker',
      markerId,
      acceptLanguage ?? 'en',
    ] as const,
  faqs: (params?: GetProgramFAQsParams) =>
    [...programKeys.all, 'faqs', params ?? {}] as const,
}
