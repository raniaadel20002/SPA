'use client'

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query'
import { toast } from 'sonner'
import { bookingsService } from '@/features/bookings/services/bookingsService'
import type {
  ApiResponse,
  Booking,
  CreateBookingDto,
} from '@/features/bookings/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'
import { bookingKeys } from './bookingKeys'

function useBookingMutation<TData, TVariables>(
  mutationFn: (variables: TVariables) => Promise<TData>,
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>
) {
  const queryClient = useQueryClient()

  return useMutation<TData, Error, TVariables>({
    ...options,
    mutationFn,
    onSuccess: (data, variables, onMutateResult, context) => {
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
  return useBookingMutation(bookingsService.create, options)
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
  return useBookingMutation(bookingsService.confirm, options)
}

export function useFinishBooking(
  options?: Omit<
    UseMutationOptions<ApiResponse<Booking>, Error, number>,
    'mutationFn'
  >
) {
  return useBookingMutation(bookingsService.finish, options)
}
