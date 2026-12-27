'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { useResolveEntityIdBySlug } from '@/features/common/hooks/useResolveEntityIdBySlug'
import { programFAQsService } from '@/features/programs/services/programFAQsService'
import { programsService } from '@/features/programs/services/programsService'
import type {
  ApiResponse,
  GetAllProgramsParams,
  GetProgramByIdParams,
  GetProgramByMarkerParams,
  GetProgramFAQsParams,
  Program,
  ProgramFAQ,
} from '@/features/programs/types'
import { normalizeLocale } from '@/shared/i18n'
import { programKeys } from './programKeys'

type ProgramsQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Program[]>, Error, ApiResponse<Program[]>>,
  'queryKey' | 'queryFn'
>

type ProgramQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Program>, Error, ApiResponse<Program>>,
  'queryKey' | 'queryFn'
>

type ProgramFAQsQueryOptions = Omit<
  UseQueryOptions<ApiResponse<ProgramFAQ[]>, Error, ApiResponse<ProgramFAQ[]>>,
  'queryKey' | 'queryFn'
>

export function usePrograms(
  params?: GetAllProgramsParams,
  options?: ProgramsQueryOptions
) {
  return useQuery({
    queryKey: programKeys.list(params),
    queryFn: () => programsService.getAll(params),
    ...options,
  })
}

export function useProgram(
  params: GetProgramByIdParams,
  options?: ProgramQueryOptions
) {
  return useQuery({
    queryKey: programKeys.detail(params.id, params.acceptLanguage),
    queryFn: () => programsService.getById(params),
    ...options,
    enabled:
      Number.isFinite(params.id) && params.id > 0 && (options?.enabled ?? true),
  })
}

export function useProgramByMarker(
  params: GetProgramByMarkerParams,
  options?: ProgramQueryOptions
) {
  return useQuery({
    queryKey: programKeys.marker(params.markerId, params.acceptLanguage),
    queryFn: () => programsService.getByMarker(params),
    ...options,
    enabled: Boolean(params.markerId?.trim()) && (options?.enabled ?? true),
  })
}

export function useProgramFAQs(
  params?: GetProgramFAQsParams,
  options?: ProgramFAQsQueryOptions
) {
  return useQuery({
    queryKey: programKeys.faqs(params),
    queryFn: () => programFAQsService.getAll(params),
    ...options,
  })
}

export function useResolveProgramIdBySlug(
  slug: string,
  acceptLanguage?: string
) {
  const activeLocale = normalizeLocale(acceptLanguage)

  return useResolveEntityIdBySlug<Program>({
    slug,
    activeLocale,
    getQueryKey: (locale) =>
      programKeys.list({
        PageNumber: 1,
        PageSize: 100,
        includeInactive: false,
        acceptLanguage: locale,
      }),
    fetchList: (locale) =>
      programsService.getAll({
        PageNumber: 1,
        PageSize: 100,
        includeInactive: false,
        acceptLanguage: locale,
      }),
    getLabel: (item) => item.name,
  })
}
