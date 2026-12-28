'use client'

import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { useMultiLocaleEntity } from '@/features/common/hooks/useMultiLocaleEntity'
import {
  programKeys,
  programsService,
  type Program,
} from '@/features/programs'
import type { LocalizedTextFields } from '@/models/common/api'
import { ProgramFormBody } from './ProgramFormBody'

interface ProgramFormProps {
  open: boolean
  program: Program | null
  locale: string
  nextDisplayOrder?: number
  onClose: () => void
}

export function ProgramForm({
  open,
  program,
  locale,
  nextDisplayOrder = 1,
  onClose,
}: ProgramFormProps) {
  const isEdit = Boolean(program)
  const programId = program?.id ?? 0

  const { en, de, fr, isLoading } = useMultiLocaleEntity({
    enabled: open && isEdit && programId > 0,
    getQueryKey: (loc) => programKeys.detail(programId, loc),
    fetchByLocale: (loc) =>
      programsService.getById({ id: programId, acceptLanguage: loc }),
  })

  const effectiveProgram = en ?? program
  const initialName: LocalizedTextFields = isEdit
    ? {
        en: en?.name ?? (locale === 'en' ? program?.name : '') ?? '',
        de: de?.name ?? (locale === 'de' ? program?.name : undefined),
        fr: fr?.name ?? (locale === 'fr' ? program?.name : undefined),
      }
    : {}
  const initialDescription: LocalizedTextFields = isEdit
    ? {
        en:
          en?.description ?? (locale === 'en' ? program?.description : '') ?? '',
        de:
          de?.description ??
          (locale === 'de' ? program?.description : undefined),
        fr:
          fr?.description ??
          (locale === 'fr' ? program?.description : undefined),
      }
    : {}

  return (
    <AdminDrawer
      open={open}
      title={isEdit ? 'Edit Program' : 'Add Program'}
      onClose={onClose}
    >
      {isLoading ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-xs font-medium text-[#1A3419]/70">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#267D32] border-t-transparent" />
          <span>Loading program details...</span>
        </div>
      ) : (
        <ProgramFormBody
          key={effectiveProgram?.id ?? 'new'}
          program={effectiveProgram}
          locale={locale}
          nextDisplayOrder={nextDisplayOrder}
          initialName={initialName}
          initialDescription={initialDescription}
          deProgram={de}
          frProgram={fr}
          onClose={onClose}
        />
      )}
    </AdminDrawer>
  )
}
