'use client'

import { useState } from 'react'
import { FiCheck, FiStar, FiTrash2, FiX } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import {
  useAdminPackageReviews,
  useAdminProgramReviews,
  useDeletePackageReview,
  useDeleteProgramReview,
  useUpdatePackageReviewStatus,
  useUpdateProgramReviewStatus,
} from '@/features/reviews'
import { extractApiErrorMessage } from '@/shared/utils/apiError'

type ReviewTarget = 'packages' | 'programs'
type StatusFilter = undefined | 0 | 1 | 2

const STATUS_TABS: ReadonlyArray<{ label: string; value: StatusFilter }> = [
  { label: 'All', value: undefined },
  { label: 'Pending', value: 0 },
  { label: 'Approved', value: 1 },
  { label: 'Rejected', value: 2 },
]

export function ReviewsTable() {
  const [target, setTarget] = useState<ReviewTarget>('packages')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(undefined)
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null)

  const packageReviewsQuery = useAdminPackageReviews(
    { PageNumber: 1, PageSize: 50, Status: statusFilter },
    { enabled: target === 'packages' }
  )
  const programReviewsQuery = useAdminProgramReviews(
    { PageNumber: 1, PageSize: 50, Status: statusFilter },
    { enabled: target === 'programs' }
  )

  const updatePackageStatus = useUpdatePackageReviewStatus()
  const updateProgramStatus = useUpdateProgramReviewStatus()
  const deletePackageReview = useDeletePackageReview()
  const deleteProgramReview = useDeleteProgramReview()

  const activeQuery =
    target === 'packages' ? packageReviewsQuery : programReviewsQuery
  const reviews = activeQuery.data?.data ?? []

  const isStatusPending =
    updatePackageStatus.isPending || updateProgramStatus.isPending
  const isDeletePending =
    deletePackageReview.isPending || deleteProgramReview.isPending

  const handleStatusChange = (id: number, status: string) => {
    const mutation =
      target === 'packages' ? updatePackageStatus : updateProgramStatus
    mutation.mutate(
      { id, status },
      {
        onSuccess: () => {
          toast.success(`Review marked as ${status}`, {
            position: 'top-center',
          })
        },
      }
    )
  }

  const handleDelete = (id: number) => {
    const mutation =
      target === 'packages' ? deletePackageReview : deleteProgramReview
    mutation.mutate(id, {
      onSuccess: () => {
        toast.success('Review deleted', { position: 'top-center' })
        setConfirmDeleteId(null)
      },
    })
  }

  return (
    <AdminShell
      title="Reviews"
      subtitle="Moderate customer reviews for spa packages and programs"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(
            [
              { id: 'packages', label: 'Package Reviews' },
              { id: 'programs', label: 'Program Reviews' },
            ] as const
          ).map((item) => {
            const isActive = target === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTarget(item.id)
                  setConfirmDeleteId(null)
                }}
                className={`inline-flex h-9 items-center rounded-full px-4 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#1A3419] text-white'
                    : 'border border-[#1A3419]/15 bg-white text-[#1A3419] hover:border-[#267D32]'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {STATUS_TABS.map((tab) => {
            const isActive = statusFilter === tab.value
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => setStatusFilter(tab.value)}
                className={`inline-flex h-9 items-center rounded-full px-4 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#267D32] text-white'
                    : 'border border-[#1A3419]/15 bg-white text-[#1A3419] hover:border-[#267D32]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white">
        {activeQuery.isLoading ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            Loading {target === 'packages' ? 'package' : 'program'} reviews...
          </div>
        ) : activeQuery.isError ? (
          <div className="p-6 text-sm text-red-700">
            {extractApiErrorMessage(activeQuery.error)}
          </div>
        ) : reviews.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            No {target === 'packages' ? 'package' : 'program'} reviews found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-[#1A3419]/10 bg-[#F6F3EC] text-[11px] font-semibold tracking-wider text-[#1A3419]/70 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Guest</th>
                  <th className="px-5 py-3.5">
                    {target === 'packages' ? 'Package' : 'Program'}
                  </th>
                  <th className="px-5 py-3.5">Rating</th>
                  <th className="px-5 py-3.5">Comment</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A3419]/8">
                {reviews.map((review) => {
                  const isConfirming = confirmDeleteId === review.id
                  return (
                    <tr key={review.id} className="hover:bg-[#F8F8EF]/60">
                      <td className="px-5 py-3.5 align-top">
                        <p className="font-medium text-[#1A3419]">
                          {review.firstName} {review.lastName}
                        </p>
                        {review.email && (
                          <p className="text-xs text-[#1A3419]/60">
                            {review.email}
                          </p>
                        )}
                        {review.phone && (
                          <p className="text-xs text-[#1A3419]/60">
                            {review.phone}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-3.5 align-top font-medium text-[#1A3419]">
                        {review.entityName ||
                          `${target === 'packages' ? 'Package' : 'Program'} #${review.entityId}`}
                      </td>
                      <td className="px-5 py-3.5 align-top">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#1A3419]">
                          <FiStar size={13} className="text-[#267D32]" />
                          {review.rate}
                        </span>
                      </td>
                      <td className="max-w-sm px-5 py-3.5 align-top text-xs leading-relaxed text-[#1A3419]/80">
                        {review.comment}
                      </td>
                      <td className="px-5 py-3.5 align-top">
                        <span className="rounded-full bg-[#E5F2C5] px-2.5 py-0.5 text-xs font-semibold text-[#1A3419]">
                          {review.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right align-top whitespace-nowrap">
                        {isConfirming ? (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDelete(review.id)}
                              disabled={isDeletePending}
                              className="rounded-full bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700"
                            >
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-full border border-[#1A3419]/15 bg-white px-3 py-1 text-xs font-medium text-[#1A3419]"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(review.id, 'Approved')
                              }
                              disabled={isStatusPending}
                              aria-label="Approve review"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 text-[#267D32] hover:border-[#267D32] hover:bg-[#E5F2C5]/40"
                            >
                              <FiCheck size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(review.id, 'Rejected')
                              }
                              disabled={isStatusPending}
                              aria-label="Reject review"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 text-amber-700 hover:border-amber-500 hover:bg-amber-50"
                            >
                              <FiX size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(review.id)}
                              aria-label="Delete review"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-700 hover:bg-red-50"
                            >
                              <FiTrash2 size={14} />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  )
}
