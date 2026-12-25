'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { programsService } from '@/features/programs/services/programsService'
import type {
  ApiResponse,
  GetAllProgramsParams,
  GetProgramByIdParams,
  GetProgramByMarkerParams,
  Program,
} from '@/features/programs/types'
import { programKeys } from './programKeys'

type ProgramsQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Program[]>, Error, ApiResponse<Program[]>>,
  'queryKey' | 'queryFn'
>

type ProgramQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Program>, Error, ApiResponse<Program>>,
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
