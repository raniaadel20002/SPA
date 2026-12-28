'use client'

import { FiArrowDown, FiArrowUp, FiEdit2, FiKey, FiTrash2 } from 'react-icons/fi'
import { ConfirmActionButtons } from '@/components/adminComp/Common/ConfirmActionButtons'
import type { Admin } from '@/features/admins'

export type AdminRowActionType = 'promote' | 'demote' | 'delete'

interface AdminRowActionsProps {
  admin: Admin
  targetIsSuperAdmin: boolean
  selfRow: boolean
  pendingAction: AdminRowActionType | null
  isActionPending: boolean
  onRequestAction: (action: AdminRowActionType) => void
  onCancelAction: () => void
  onConfirmPromote: () => void
  onConfirmDemote: () => void
  onConfirmDelete: () => void
  onEdit: () => void
  onUpdatePassword: () => void
}

export function AdminRowActions({
  admin,
  targetIsSuperAdmin,
  selfRow,
  pendingAction,
  isActionPending,
  onRequestAction,
  onCancelAction,
  onConfirmPromote,
  onConfirmDemote,
  onConfirmDelete,
  onEdit,
  onUpdatePassword,
}: AdminRowActionsProps) {
  if (pendingAction === 'promote') {
    return (
      <ConfirmActionButtons
        confirmLabel="Confirm Promote"
        tone="primary"
        disabled={isActionPending}
        onConfirm={onConfirmPromote}
        onCancel={onCancelAction}
      />
    )
  }

  if (pendingAction === 'demote') {
    return (
      <ConfirmActionButtons
        confirmLabel={selfRow ? 'Confirm Self-Demote' : 'Confirm Demote'}
        tone="warning"
        disabled={isActionPending}
        onConfirm={onConfirmDemote}
        onCancel={onCancelAction}
      />
    )
  }

  if (pendingAction === 'delete') {
    return (
      <ConfirmActionButtons
        confirmLabel="Confirm Delete"
        tone="danger"
        disabled={isActionPending}
        onConfirm={onConfirmDelete}
        onCancel={onCancelAction}
      />
    )
  }

  return (
    <>
      {targetIsSuperAdmin ? (
        <button
          type="button"
          onClick={() => onRequestAction('demote')}
          disabled={isActionPending}
          title={`Demote ${admin.firstName} to Admin`}
          className="inline-flex h-8 items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 disabled:opacity-50"
        >
          <FiArrowDown size={13} aria-hidden="true" />
          <span>Demote</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onRequestAction('promote')}
          disabled={isActionPending}
          title={`Promote ${admin.firstName} to SuperAdmin`}
          className="inline-flex h-8 items-center gap-1 rounded-full border border-[#267D32]/35 bg-[#E5F2C5]/75 px-3 text-xs font-semibold text-[#1A3419] transition-colors hover:bg-[#BDE64A] disabled:opacity-50"
        >
          <FiArrowUp size={13} aria-hidden="true" />
          <span>Promote</span>
        </button>
      )}

      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${admin.firstName}`}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 text-[#1A3419] hover:border-[#267D32] hover:text-[#267D32]"
      >
        <FiEdit2 size={14} />
      </button>
      <button
        type="button"
        onClick={onUpdatePassword}
        aria-label={`Update password for ${admin.firstName}`}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 text-[#1A3419] hover:border-[#267D32] hover:text-[#267D32]"
      >
        <FiKey size={14} />
      </button>
      <button
        type="button"
        onClick={() => onRequestAction('delete')}
        disabled={isActionPending}
        aria-label={`Delete ${admin.firstName}`}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-700 hover:bg-red-50 disabled:opacity-50"
      >
        <FiTrash2 size={14} />
      </button>
    </>
  )
}
