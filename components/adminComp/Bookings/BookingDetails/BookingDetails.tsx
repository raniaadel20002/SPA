'use client'

import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import {
  useConfirmBooking,
  useFinishBooking,
  type Booking,
} from '@/features/bookings'

interface BookingDetailsProps {
  open: boolean
  booking: Booking
  onClose: () => void
}

export function BookingDetails({
  open,
  booking,
  onClose,
}: BookingDetailsProps) {
  const confirmMutation = useConfirmBooking()
  const finishMutation = useFinishBooking()

  const handleConfirm = () => {
    confirmMutation.mutate(booking.id, {
      onSuccess: () => {
        toast.success('Booking confirmed', { position: 'top-center' })
        onClose()
      },
    })
  }

  const handleFinish = () => {
    finishMutation.mutate(booking.id, {
      onSuccess: () => {
        toast.success('Booking marked as finished', { position: 'top-center' })
        onClose()
      },
    })
  }

  return (
    <AdminDrawer
      open={open}
      title={`Booking #${booking.id}`}
      subtitle={`${booking.firstName} ${booking.lastName} · ${booking.status}`}
      onClose={onClose}
    >
      <div className="space-y-5 text-sm text-[#1A3419]">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[#1A3419]/10 bg-white p-4">
          <div>
            <p className="text-[10.5px] font-semibold tracking-wider text-[#1A3419]/55 uppercase">
              Guest
            </p>
            <p className="mt-0.5 font-medium">
              {booking.firstName} {booking.lastName}
            </p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold tracking-wider text-[#1A3419]/55 uppercase">
              Nationality
            </p>
            <p className="mt-0.5 font-medium">{booking.nationality || '—'}</p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold tracking-wider text-[#1A3419]/55 uppercase">
              Phone
            </p>
            <p className="mt-0.5 font-medium">{booking.phone}</p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold tracking-wider text-[#1A3419]/55 uppercase">
              Email
            </p>
            <p className="mt-0.5 font-medium break-all">{booking.email}</p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold tracking-wider text-[#1A3419]/55 uppercase">
              Hotel &amp; Room
            </p>
            <p className="mt-0.5 font-medium">
              {booking.hotelName}
              {booking.roomNo ? ` · Room ${booking.roomNo}` : ''}
            </p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold tracking-wider text-[#1A3419]/55 uppercase">
              Booking Date
            </p>
            <p className="mt-0.5 font-medium">{booking.bookingDate}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#1A3419]/10 bg-white p-4">
          <p className="text-[11px] font-semibold tracking-wider text-[#1A3419]/65 uppercase">
            Items ({booking.bookingItems?.length ?? 0})
          </p>
          <ul className="mt-3 divide-y divide-[#1A3419]/8">
            {booking.bookingItems?.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-2.5"
              >
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-xs text-[#1A3419]/65">
                    {item.entityType} · {item.totalPersons} persons × €
                    {item.price}
                  </p>
                </div>
                <span className="font-semibold">€ {item.subTotal}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-[#1A3419]/10 pt-3">
            <span className="font-semibold">Total</span>
            <span className="text-lg font-bold">€ {booking.totalPrice}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#1A3419]/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-full border border-[#1A3419]/20 bg-white px-5 text-xs font-semibold text-[#1A3419]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={confirmMutation.isPending}
            className="h-10 rounded-full bg-[#267D32] px-5 text-xs font-semibold text-white hover:bg-[#1A3419] disabled:opacity-50"
          >
            {confirmMutation.isPending ? 'Confirming...' : 'Confirm'}
          </button>
          <button
            type="button"
            onClick={handleFinish}
            disabled={finishMutation.isPending}
            className="h-10 rounded-full bg-[#1A3419] px-5 text-xs font-semibold text-white hover:bg-[#267D32] disabled:opacity-50"
          >
            {finishMutation.isPending ? 'Finishing...' : 'Finish'}
          </button>
        </div>
      </div>
    </AdminDrawer>
  )
}
