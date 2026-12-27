'use client'

import {
  useMutation,
  useQueryClient,
  type QueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { bookingsService } from '@/features/bookings/services/bookingsService'
import type {
  ApiResponse,
  Booking,
  CreateBookingDto,
} from '@/features/bookings/types'
import {
  getTodayBookingDate,
  isPastBookingDate,
} from '@/features/bookings/utils/bookingDate'
import {
  canConfirmBooking,
  canFinishBooking,
  getConfirmDisabledReason,
  getFinishDisabledReason,
} from '@/features/bookings/utils/bookingStatus'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { bookingKeys } from './bookingKeys'

function findCachedBookingById(
  queryClient: QueryClient,
  bookingId: number
): Booking | null {
  const entries = queryClient.getQueriesData<
    ApiResponse<Booking[]> | ApiResponse<Booking>
  >({
    queryKey: bookingKeys.all,
  })

  for (const [, payload] of entries) {
    const data = payload?.data
    if (!data) continue
    if (Array.isArray(data)) {
      const matched = data.find((item) => item.id === bookingId)
      if (matched) return matched
    } else if (typeof data === 'object' && 'id' in data && data.id === bookingId) {
      return data
    }
  }

  return null
}

function updateCachedBooking(queryClient: QueryClient, updated: Booking): void {
  queryClient.setQueriesData<ApiResponse<Booking[]> | ApiResponse<Booking>>(
    { queryKey: bookingKeys.all },
    (current) => {
      if (!current?.data) return current
      if (Array.isArray(current.data)) {
        return {
          ...current,
          data: current.data.map((item) =>
            item.id === updated.id ? { ...item, ...updated } : item
          ),
        }
      }
      if (typeof current.data === 'object' && current.data.id === updated.id) {
        return {
          ...current,
          data: { ...current.data, ...updated },
        }
      }
      return current
    }
  )
}

function useBookingMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
      if (
        data &&
        typeof data === 'object' &&
        'data' in data &&
        data.data &&
        typeof data.data === 'object' &&
        'id' in data.data &&
        'status' in data.data
      ) {
        updateCachedBooking(queryClient, data.data as Booking)
      }
      void queryClient.invalidateQueries({ queryKey: bookingKeys.all })
      options?.onSuccess?.(data, variables, onMutateResult, context)
    },
    onError: (error, variables, onMutateResult, context) => {
      toast.error(extractApiErrorMessage(error), { position: 'top-center' })
      options?.onError?.(error, variables, onMutateResult, context)
    },
  })
}

export function useCreateBooking(
  options?: Omit<
    UseMutationOptions<ApiResponse<Booking>, Error, CreateBookingDto>,
    'mutationFn'
  >
) {
  return useBookingMutation(async (payload: CreateBookingDto) => {
    if (isPastBookingDate(payload.bookingDate, getTodayBookingDate())) {
      throw new Error('Booking date cannot be in the past.')
    }
    return bookingsService.create(payload)
  }, options)
}

export function useDeleteBooking(
  options?: Omit<
    UseMutationOptions<ApiResponse<string>, Error, number>,
    'mutationFn'
  >
) {
  return useBookingMutation(bookingsService.remove, options)
}

export function useConfirmBooking(
  options?: Omit<
    UseMutationOptions<ApiResponse<Booking>, Error, number>,
    'mutationFn'
  >
) {
  const queryClient = useQueryClient()

  return useBookingMutation(async (id: number) => {
    const cached = findCachedBookingById(queryClient, id)
    if (cached && !canConfirmBooking(cached.status)) {
      throw new Error(
        getConfirmDisabledReason(cached.status) ??
          'Only Pending bookings can be Confirmed.'
      )
    }
    return bookingsService.confirm(id)
  }, options)
}

export function useFinishBooking(
  options?: Omit<
    UseMutationOptions<ApiResponse<Booking>, Error, number>,
    'mutationFn'
  >
) {
  const queryClient = useQueryClient()

  return useBookingMutation(async (id: number) => {
    const cached = findCachedBookingById(queryClient, id)
    if (cached && !canFinishBooking(cached.status)) {
      throw new Error(
        getFinishDisabledReason(cached.status) ??
          'Only Pending or Confirmed bookings can be Finished.'
      )
    }
    return bookingsService.finish(id)
  }, options)
}
