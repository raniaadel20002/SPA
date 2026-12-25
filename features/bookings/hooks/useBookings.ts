'use client'

import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { bookingsService } from '@/features/bookings/services/bookingsService'
import type {
  ApiResponse,
  Booking,
  GetAllBookingsParams,
} from '@/features/bookings/types'
import { bookingKeys } from './bookingKeys'

type BookingsQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Booking[]>, Error, ApiResponse<Booking[]>>,
  'queryKey' | 'queryFn'
>

type BookingByIdQueryOptions = Omit<
  UseQueryOptions<ApiResponse<Booking>, Error, ApiResponse<Booking>>,
  'queryKey' | 'queryFn'
>

export function useBookings(
  params?: GetAllBookingsParams,
  options?: BookingsQueryOptions
) {
  return useQuery({
    queryKey: bookingKeys.list(params),
    queryFn: () => bookingsService.getAll(params),
    ...options,
  })
}

export function useBooking(id: number, options?: BookingByIdQueryOptions) {
  return useQuery({
    queryKey: bookingKeys.detail(id),
    queryFn: () => bookingsService.getById(id),
    ...options,
    enabled: Number.isFinite(id) && id > 0 && (options?.enabled ?? true),
  })
}
