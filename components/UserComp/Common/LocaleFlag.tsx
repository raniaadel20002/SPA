import type { LocaleCode } from '@/shared/i18n'

interface LocaleFlagProps {
  code: LocaleCode
  className?: string
}

export function LocaleFlag({
  code,
  className = 'h-3.5 w-5 shrink-0 rounded-[2px] border border-black/10',
}: LocaleFlagProps) {
  if (code === 'de') {
    return (
      <svg
        viewBox="0 0 24 16"
        aria-hidden="true"
        className={className}
      >
        <rect width="24" height="5.34" y="0" fill="#111111" />
        <rect width="24" height="5.34" y="5.33" fill="#DD0000" />
        <rect width="24" height="5.34" y="10.66" fill="#FFCE00" />
      </svg>
    )
  }

  if (code === 'fr') {
    return (
      <svg
        viewBox="0 0 24 16"
        aria-hidden="true"
        className={className}
      >
        <rect width="8" height="16" x="0" fill="#0055A4" />
        <rect width="8" height="16" x="8" fill="#FFFFFF" />
        <rect width="8" height="16" x="16" fill="#EF4135" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 16"
      aria-hidden="true"
      className={className}
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
      <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5.2" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
    </svg>
  )
}
