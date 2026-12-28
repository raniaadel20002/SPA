'use client'

import { useState } from 'react'
import { FiCheck, FiCheckCircle, FiEye, FiTrash2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import { ConfirmActionButtons } from '@/components/adminComp/Common/ConfirmActionButtons'
import {
  BOOKING_FLOW_NOTE,
  canConfirmBooking,
  canFinishBooking,
  formatBookingTimeDisplay,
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
import { usePrograms } from '@/features/programs'
import { BookingDetails } from '../BookingDetails/BookingDetails'
import { BookingsFilters } from './BookingsFilters'

export function BookingsTable() {
  const [searchItem, setSearchItem] = useState('')
  const [phone, setPhone] = useState('')
  const [nationality, setNationality] = useState('')
  const [dateFilter, setDateFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState<'' | BookingStatusFilter>('')
  const [programId, setProgramId] = useState('')
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)

  const { data: programsData } = usePrograms({
    PageNumber: 1,
    PageSize: 100,
    includeInactive: true,
    acceptLanguage: 'en',
  })

  const { data, isLoading } = useBookings({
    PageNumber: 1,
    PageSize: 50,
    SearchItem: searchItem.trim() || undefined,
    Phone: phone.trim() || undefined,
    Nationality: nationality.trim() || undefined,
    Date: dateFilter.trim() || undefined,
    Status: statusFilter === '' ? undefined : statusFilter,
    ProgramId: programId ? Number(programId) : undefined,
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

      <BookingsFilters
        searchItem={searchItem}
        phone={phone}
        nationality={nationality}
        dateFilter={dateFilter}
        statusFilter={statusFilter}
        programId={programId}
        programs={programsData?.data ?? []}
        onSearchChange={setSearchItem}
        onPhoneChange={setPhone}
        onNationalityChange={setNationality}
        onDateChange={setDateFilter}
        onStatusChange={setStatusFilter}
        onProgramChange={setProgramId}
      />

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
                  const itemTimes = Array.from(
                    new Set(
                      (booking.bookingItems ?? [])
                        .map((item) => formatBookingTimeDisplay(item.timeFrom))
                        .filter(Boolean)
                    )
                  ).join(', ')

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
                          {itemTimes ? ` · ${itemTimes}` : ''}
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
