import type { PaginationParams } from '@/models/common/api'

export interface BookingItem {
  id: number
  entityType: string
  entityId: number
  title: string
  price: number
  totalPersons: number
  timeFrom: string
  subTotal: number
}

export interface Booking {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  nationality: string
  bookingDate: string
  hotelName: string
  roomNo: string
  totalPrice: number
  status: string
  createdAt: string
  bookingItems: BookingItem[]
}

export type BookingStatusFilter = 0 | 1 | 2 | 3

export interface GetAllBookingsParams extends PaginationParams {
  Nationality?: string
  SearchItem?: string
  Phone?: string
  Date?: string
  Status?: BookingStatusFilter
  ProgramId?: number
}

export interface CreateBookingItemDto {
  entityType: number
  entityId: number
  totalPersons: number
  timeFrom: string
}

export interface CreateBookingDto {
  firstName: string
  lastName: string
  email: string
  phone: string
  nationality: string
  bookingDate: string
  hotelName: string
  roomNo: string
  bookingItems: CreateBookingItemDto[]
}
