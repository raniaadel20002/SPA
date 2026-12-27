export type CanonicalBookingStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Finished'
  | 'Cancelled'
  | 'Unknown'

export interface BookingStatusInfo {
  status: CanonicalBookingStatus
  label: string
  description: string
  badgeClass: string
}

export const BOOKING_FLOW_NOTE =
  'Forward-only workflow: Pending -> Confirmed (accepted, awaiting arrival, no payment) -> Finished (service delivered and payment collected). Pending -> Finished is also allowed.'

const STATUS_META: Record<
  Exclude<CanonicalBookingStatus, 'Unknown'>,
  Omit<BookingStatusInfo, 'status'>
> = {
  Pending: {
    label: 'Pending',
    description: 'Awaiting acceptance (can move to Confirmed or Finished).',
    badgeClass: 'bg-amber-100 text-amber-900',
  },
  Confirmed: {
    label: 'Confirmed',
    description: 'Accepted, awaiting arrival, no payment collected.',
    badgeClass: 'bg-[#E5F2C5] text-[#1A3419]',
  },
  Finished: {
    label: 'Finished',
    description: 'Service delivered and payment collected.',
    badgeClass: 'bg-[#1A3419] text-white',
  },
  Cancelled: {
    label: 'Cancelled',
    description: 'Booking cancelled (final status).',
    badgeClass: 'bg-red-100 text-red-800',
  },
}

export function normalizeBookingStatus(
  rawStatus: string | number | null | undefined
): CanonicalBookingStatus {
  const normalized = String(rawStatus ?? '')
    .trim()
    .toLowerCase()

  if (normalized === 'pending' || normalized === '0') {
    return 'Pending'
  }
  if (normalized === 'confirmed' || normalized === '1') {
    return 'Confirmed'
  }
  if (normalized === 'finished' || normalized === '2') {
    return 'Finished'
  }
  if (
    normalized === 'cancelled' ||
    normalized === 'canceled' ||
    normalized === '3'
  ) {
    return 'Cancelled'
  }
  return 'Unknown'
}

export function getBookingStatusInfo(
  rawStatus: string | number | null | undefined
): BookingStatusInfo {
  const status = normalizeBookingStatus(rawStatus)
  if (status === 'Unknown') {
    const fallbackLabel = String(rawStatus ?? '').trim() || 'Unknown'
    return {
      status,
      label: fallbackLabel,
      description: 'Status transition is unavailable for unrecognized states.',
      badgeClass: 'bg-gray-100 text-gray-700',
    }
  }
  return {
    status,
    ...STATUS_META[status],
  }
}

export function canConfirmBooking(
  rawStatus: string | number | null | undefined
): boolean {
  return normalizeBookingStatus(rawStatus) === 'Pending'
}

export function canFinishBooking(
  rawStatus: string | number | null | undefined
): boolean {
  const status = normalizeBookingStatus(rawStatus)
  return status === 'Pending' || status === 'Confirmed'
}

export function getConfirmDisabledReason(
  rawStatus: string | number | null | undefined
): string | null {
  const status = normalizeBookingStatus(rawStatus)
  if (status === 'Pending') return null
  if (status === 'Confirmed') {
    return 'Booking is already Confirmed.'
  }
  if (status === 'Finished') {
    return 'Cannot revert a Finished booking back to Confirmed.'
  }
  if (status === 'Cancelled') {
    return 'Cancelled bookings cannot be Confirmed.'
  }
  return 'Only Pending bookings can be Confirmed.'
}

export function getFinishDisabledReason(
  rawStatus: string | number | null | undefined
): string | null {
  const status = normalizeBookingStatus(rawStatus)
  if (status === 'Pending' || status === 'Confirmed') return null
  if (status === 'Finished') {
    return 'Booking is already Finished.'
  }
  if (status === 'Cancelled') {
    return 'Cancelled bookings cannot be Finished.'
  }
  return 'Only Pending or Confirmed bookings can be Finished.'
}
