'use client'

import { useState } from 'react'
import { FiCheck, FiCheckCircle, FiEye, FiSearch, FiTrash2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import { ConfirmActionButtons } from '@/components/adminComp/Common/ConfirmActionButtons'
import {
  BOOKING_FLOW_NOTE,
  canConfirmBooking,
  canFinishBooking,
  getBookingStatusInfo,
  getConfirmDisabledReason,
  getFinishDisabledReason,
  useBookings,
  useConfirmBooking,
  useDeleteBooking,
  useFinishBooking,
  type Booking,
  type BookingStatusFilter,
} from '@/features/bookings'
import { BookingDetails } from '../BookingDetails/BookingDetails'

const STATUS_OPTIONS: ReadonlyArray<{
  label: string
  value: '' | BookingStatusFilter
}> = [
  { label: 'All Statuses', value: '' },
  { label: 'Pending', value: 0 },
  { label: 'Confirmed (Awaiting Arrival, No Payment)', value: 1 },
  { label: 'Finished (Delivered & Paid)', value: 2 },
  { label: 'Cancelled', value: 3 },
]

export function BookingsTable() {
  const [searchItem, setSearchItem] = useState('')
  const [dateFilter, setDateFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState<'' | BookingStatusFilter>('')
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)

  const { data, isLoading } = useBookings({
    PageNumber: 1,
    PageSize: 50,
    SearchItem: searchItem.trim() || undefined,
    Date: dateFilter.trim() || undefined,
    Status: statusFilter === '' ? undefined : statusFilter,
  })

  const confirmMutation = useConfirmBooking()
  const finishMutation = useFinishBooking()
  const deleteMutation = useDeleteBooking()

  const bookings = data?.data ?? []
  const activeBooking = selectedBooking
    ? (bookings.find((item) => item.id === selectedBooking.id) ?? selectedBooking)
    : null
  const isTransitionPending =
    confirmMutation.isPending || finishMutation.isPending

  const handleConfirm = (booking: Booking) => {
    if (!canConfirmBooking(booking.status)) {
      toast.error(
        getConfirmDisabledReason(booking.status) ??
          'Only Pending bookings can be Confirmed.',
        { position: 'top-center' }
      )
      return
    }
    confirmMutation.mutate(booking.id, {
      onSuccess: () =>
        toast.success('Booking confirmed (awaiting arrival, no payment)', {
          position: 'top-center',
        }),
    })
  }

  const handleFinish = (booking: Booking) => {
    if (!canFinishBooking(booking.status)) {
      toast.error(
        getFinishDisabledReason(booking.status) ??
          'Only Pending or Confirmed bookings can be Finished.',
        { position: 'top-center' }
      )
      return
    }
    finishMutation.mutate(booking.id, {
      onSuccess: () =>
        toast.success('Booking finished (service delivered and paid)', {
          position: 'top-center',
        }),
    })
  }

  const handleDelete = (booking: Booking) => {
    setConfirmDeleteId(null)
    deleteMutation.mutate(booking.id, {
      onSuccess: () =>
        toast.success('Booking deleted', { position: 'top-center' }),
    })
  }

  return (
    <AdminShell
      title="Bookings"
      subtitle="Forward-only status flow: Pending -> Confirmed (awaiting arrival, no payment) -> Finished (delivered & paid)"
    >
      <div className="mb-4 rounded-xl border border-[#1A3419]/10 bg-[#F6F3EC] px-4 py-2.5 text-xs text-[#1A3419]/80">
        {BOOKING_FLOW_NOTE}
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[240px] flex-1">
          <FiSearch
            size={15}
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#1A3419]/45"
          />
          <input
            type="search"
            value={searchItem}
            onChange={(e) => setSearchItem(e.target.value)}
            placeholder="Search by guest name, email, or hotel..."
            className="h-10 w-full rounded-full border border-[#1A3419]/15 bg-white pr-4 pl-10 text-sm text-[#1A3419] focus:border-[#267D32] focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(
              e.target.value === ''
                ? ''
                : (Number(e.target.value) as BookingStatusFilter)
            )
          }
          className="h-10 rounded-full border border-[#1A3419]/15 bg-white px-4 text-xs font-semibold text-[#1A3419] focus:border-[#267D32] focus:outline-none"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={String(opt.value)} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <input
          type="date"
          aria-label="Filter by booking date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="h-10 rounded-full border border-[#1A3419]/15 bg-white px-4 text-xs font-semibold text-[#1A3419] focus:border-[#267D32] focus:outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            Loading bookings...
          </div>
        ) : bookings.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            No bookings found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#1A3419]/10 bg-[#F6F3EC] text-[11px] font-semibold tracking-wider text-[#1A3419]/70 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Guest</th>
                  <th className="px-5 py-3.5">Hotel</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Total</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A3419]/8">
                {bookings.map((booking) => {
                  const statusInfo = getBookingStatusInfo(booking.status)
                  const allowConfirm = canConfirmBooking(booking.status)
                  const allowFinish = canFinishBooking(booking.status)

                  return (
                    <tr key={booking.id} className="hover:bg-[#F8F8EF]/60">
                      <td className="px-5 py-3.5">
                        <p className="font-medium">
                          {booking.firstName} {booking.lastName}
                        </p>
                        <p className="text-xs text-[#1A3419]/65">
                          {booking.phone}
                          {booking.nationality ? ` · ${booking.nationality}` : ''}
                        </p>
                        {booking.email && (
                          <p className="text-xs text-[#1A3419]/55">
                            {booking.email}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-[#1A3419]/75">
                        {booking.hotelName}
                        {booking.roomNo ? ` (${booking.roomNo})` : ''}
                      </td>
                      <td className="px-5 py-3.5 text-[#1A3419]/75">
                        <p>{booking.bookingDate}</p>
                        <p className="text-xs text-[#1A3419]/55">
                          {booking.bookingItems?.length ?? 0} item(s)
                        </p>
                      </td>
                      <td className="px-5 py-3.5 font-semibold">
                        € {booking.totalPrice}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex flex-col items-start gap-1">
                          <span
                            title={statusInfo.description}
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusInfo.badgeClass}`}
                          >
                            {statusInfo.label}
                          </span>
                          <span className="text-[11px] leading-snug text-[#1A3419]/60">
                            {statusInfo.description}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedBooking(booking)}
                            aria-label={`View booking ${booking.id}`}
                            title="View booking details"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                          >
                            <FiEye size={14} />
                          </button>
                          {allowConfirm && (
                            <button
                              type="button"
                              onClick={() => handleConfirm(booking)}
                              disabled={isTransitionPending}
                              aria-label={`Confirm booking ${booking.id}`}
                              title="Confirm booking (accepted, awaiting arrival, no payment)"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 text-[#267D32] hover:bg-[#E5F2C5] disabled:opacity-50"
                            >
                              <FiCheck size={14} />
                            </button>
                          )}
                          {allowFinish && (
                            <button
                              type="button"
                              onClick={() => handleFinish(booking)}
                              disabled={isTransitionPending}
                              aria-label={`Finish booking ${booking.id}`}
                              title="Finish booking (service delivered and payment collected)"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 text-[#1A3419] hover:bg-[#E5F2C5] disabled:opacity-50"
                            >
                              <FiCheckCircle size={14} />
                            </button>
                          )}
                          {confirmDeleteId === booking.id ? (
                            <ConfirmActionButtons
                              disabled={deleteMutation.isPending}
                              onConfirm={() => handleDelete(booking)}
                              onCancel={() => setConfirmDeleteId(null)}
                            />
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(booking.id)}
                              disabled={deleteMutation.isPending}
                              aria-label={`Delete booking ${booking.id}`}
                              title="Delete booking"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-700 hover:bg-red-50 disabled:opacity-50"
                            >
                              <FiTrash2 size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {activeBooking && (
        <BookingDetails
          key={activeBooking.id}
          open={Boolean(activeBooking)}
          booking={activeBooking}
          onClose={() => setSelectedBooking(null)}
        />
      )}
    </AdminShell>
  )
}
