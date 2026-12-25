import apiClient from '@/clientApi/apiConfig'
import type {
  Booking,
  CreateBookingDto,
  GetAllBookingsParams,
} from '@/models/bookings/booking'
import type { ApiResponse } from '@/models/common/api'

const BOOKING_ENDPOINTS = {
  base: '/api/Bookings',
  byId: (id: number) => `/api/Bookings/${id}`,
  confirm: '/api/Bookings/confirm',
  finish: '/api/Bookings/finish',
} as const

function ensureSuccess<T>(payload: ApiResponse<T>): ApiResponse<T> {
  if (payload && payload.success === false) {
    throw new Error(payload.message || 'Request failed.')
  }
  return payload
}

function buildQueryParams(
  params?: GetAllBookingsParams
): Record<string, string | number> {
  const queryParams: Record<string, string | number> = {}
  if (!params) return queryParams

  if (params.PageNumber !== undefined) queryParams.PageNumber = params.PageNumber
  if (params.PageSize !== undefined) queryParams.PageSize = params.PageSize
  if (params.Nationality?.trim()) queryParams.Nationality = params.Nationality
  if (params.SearchItem?.trim()) queryParams.SearchItem = params.SearchItem
  if (params.Phone?.trim()) queryParams.Phone = params.Phone
  if (params.Date?.trim()) queryParams.Date = params.Date
  if (params.Status !== undefined) queryParams.Status = params.Status
  if (params.ProgramId !== undefined) queryParams.ProgramId = params.ProgramId

  return queryParams
}

export const bookingsService = {
  async getAll(
    params?: GetAllBookingsParams
  ): Promise<ApiResponse<Booking[]>> {
    const { data } = await apiClient.get<ApiResponse<Booking[]>>(
      BOOKING_ENDPOINTS.base,
      { params: buildQueryParams(params) }
    )
    return ensureSuccess(data)
  },

  async getById(id: number): Promise<ApiResponse<Booking>> {
    const { data } = await apiClient.get<ApiResponse<Booking>>(
      BOOKING_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },

  async create(payload: CreateBookingDto): Promise<ApiResponse<Booking>> {
    const { data } = await apiClient.post<ApiResponse<Booking>>(
      BOOKING_ENDPOINTS.base,
      payload
    )
    return ensureSuccess(data)
  },

  async remove(id: number): Promise<ApiResponse<string>> {
    const { data } = await apiClient.delete<ApiResponse<string>>(
      BOOKING_ENDPOINTS.byId(id)
    )
    return ensureSuccess(data)
  },

  async confirm(id: number): Promise<ApiResponse<Booking>> {
    const { data } = await apiClient.put<ApiResponse<Booking>>(
      BOOKING_ENDPOINTS.confirm,
      undefined,
      { params: { id } }
    )
    return ensureSuccess(data)
  },

  async finish(id: number): Promise<ApiResponse<Booking>> {
    const { data } = await apiClient.put<ApiResponse<Booking>>(
      BOOKING_ENDPOINTS.finish,
      undefined,
      { params: { id } }
    )
    return ensureSuccess(data)
  },
}
