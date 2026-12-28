'use client'

import { FiSearch } from 'react-icons/fi'
import type { BookingStatusFilter } from '@/features/bookings'
import type { Program } from '@/features/programs'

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

interface BookingsFiltersProps {
  searchItem: string
  phone: string
  nationality: string
  dateFilter: string
  statusFilter: '' | BookingStatusFilter
  programId: string
  programs: ReadonlyArray<Program>
  onSearchChange: (value: string) => void
  onPhoneChange: (value: string) => void
  onNationalityChange: (value: string) => void
  onDateChange: (value: string) => void
  onStatusChange: (value: '' | BookingStatusFilter) => void
  onProgramChange: (value: string) => void
}

export function BookingsFilters({
  searchItem,
  phone,
  nationality,
  dateFilter,
  statusFilter,
  programId,
  programs,
  onSearchChange,
  onPhoneChange,
  onNationalityChange,
  onDateChange,
  onStatusChange,
  onProgramChange,
}: BookingsFiltersProps) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <div className="relative min-w-[220px] flex-1">
        <FiSearch
          size={15}
          className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#1A3419]/45"
        />
        <input
          type="search"
          value={searchItem}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search guest name, email, or hotel..."
          className="h-10 w-full rounded-full border border-[#1A3419]/15 bg-white pr-4 pl-10 text-sm text-[#1A3419] focus:border-[#267D32] focus:outline-none"
        />
      </div>

      <input
        type="search"
        value={phone}
        onChange={(e) => onPhoneChange(e.target.value)}
        placeholder="Phone..."
        aria-label="Filter by phone"
        className="h-10 w-36 rounded-full border border-[#1A3419]/15 bg-white px-4 text-xs font-medium text-[#1A3419] focus:border-[#267D32] focus:outline-none"
      />

      <input
        type="search"
        value={nationality}
        onChange={(e) => onNationalityChange(e.target.value)}
        placeholder="Nationality..."
        aria-label="Filter by nationality"
        className="h-10 w-36 rounded-full border border-[#1A3419]/15 bg-white px-4 text-xs font-medium text-[#1A3419] focus:border-[#267D32] focus:outline-none"
      />

      <select
        aria-label="Filter by program"
        value={programId}
        onChange={(e) => onProgramChange(e.target.value)}
        className="h-10 max-w-[190px] rounded-full border border-[#1A3419]/15 bg-white px-4 text-xs font-semibold text-[#1A3419] focus:border-[#267D32] focus:outline-none"
      >
        <option value="">All Programs</option>
        {programs.map((program) => (
          <option key={program.id} value={String(program.id)}>
            {program.name}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by status"
        value={statusFilter}
        onChange={(e) =>
          onStatusChange(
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
        onChange={(e) => onDateChange(e.target.value)}
        className="h-10 rounded-full border border-[#1A3419]/15 bg-white px-4 text-xs font-semibold text-[#1A3419] focus:border-[#267D32] focus:outline-none"
      />
    </div>
  )
}
