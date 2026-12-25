export type BookingEntityKind = 'program' | 'package'

/**
 * Confirmed backend `BookingEntityType` enum mapping:
 * 0 = Program, 1 = Package.
 */
export const BOOKING_ENTITY_TYPE_MAP: Record<BookingEntityKind, number> = {
  program: 0,
  package: 1,
}

export function resolveBookingEntityType(kind: BookingEntityKind): number {
  return BOOKING_ENTITY_TYPE_MAP[kind]
}

export function hasResolvedBookingEntityTypes(
  kinds: ReadonlyArray<BookingEntityKind>
): boolean {
  return kinds.every(
    (kind) => typeof BOOKING_ENTITY_TYPE_MAP[kind] === 'number'
  )
}
