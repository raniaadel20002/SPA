'use client'

interface ConfirmActionButtonsProps {
  confirmLabel?: string
  cancelLabel?: string
  tone?: 'danger' | 'warning' | 'primary'
  disabled?: boolean
  onConfirm: () => void
  onCancel: () => void
}

const CONFIRM_TONE_CLASSES: Record<
  NonNullable<ConfirmActionButtonsProps['tone']>,
  string
> = {
  danger: 'bg-red-600 text-white hover:bg-red-700',
  warning: 'bg-amber-600 text-white hover:bg-amber-700',
  primary: 'bg-[#267D32] text-white hover:bg-[#1A3419]',
}

export function ConfirmActionButtons({
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'danger',
  disabled = false,
  onConfirm,
  onCancel,
}: ConfirmActionButtonsProps) {
  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={onConfirm}
        disabled={disabled}
        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors disabled:opacity-50 ${CONFIRM_TONE_CLASSES[tone]}`}
      >
        {confirmLabel}
      </button>
      <button
        type="button"
        onClick={onCancel}
        disabled={disabled}
        className="rounded-full border border-[#1A3419]/15 bg-white px-3 py-1 text-xs font-semibold text-[#1A3419] hover:border-[#1A3419] disabled:opacity-50"
      >
        {cancelLabel}
      </button>
    </div>
  )
}
