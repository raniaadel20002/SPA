import type { GetAllBookingsParams } from '@/models/bookings/booking'

export const bookingKeys = {
  all: ['bookings'] as const,
  lists: () => [...bookingKeys.all, 'list'] as const,
  list: (params?: GetAllBookingsParams) =>
    [...bookingKeys.lists(), params ?? {}] as const,
  details: () => [...bookingKeys.all, 'detail'] as const,
  detail: (id: number) => [...bookingKeys.details(), id] as const,
}
