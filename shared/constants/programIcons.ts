import { resolveMediaUrl } from '@/shared/utils/mediaUrl'

export interface ProgramIconOption {
  id: string
  label: string
  src: string
}

export const PROGRAM_ICON_OPTIONS: ReadonlyArray<ProgramIconOption> = [
  { id: 'spa', label: 'Spa', src: '/icons/Lotus icon.svg' },
  { id: 'hammam', label: 'Hammam', src: '/icons/Vector.svg' },
  { id: 'massage', label: 'Massage', src: '/icons/Massage stones.svg' },
  {
    id: 'nails',
    label: 'Nails',
    src: '/icons/fluent_hand-wave-20-regular.svg',
  },
  { id: 'hair-care', label: 'Hair Care', src: '/icons/Hair care.svg' },
  { id: 'scrub', label: 'Scrub', src: '/icons/Body scrub bowl.svg' },
  { id: 'facial', label: 'Facial', src: '/icons/Group.svg' },
]

export function matchProgramIconOption(
  value?: string | null
): ProgramIconOption | undefined {
  const normalized = value?.trim().toLowerCase()
  if (!normalized) return undefined

  return PROGRAM_ICON_OPTIONS.find(
    (option) =>
      option.src.toLowerCase() === normalized ||
      option.id === normalized ||
      option.label.toLowerCase() === normalized
  )
}

export function resolveProgramIconSrc(value?: string | null): string | null {
  const matched = matchProgramIconOption(value)
  if (matched) return matched.src
  return resolveMediaUrl(value)
}
