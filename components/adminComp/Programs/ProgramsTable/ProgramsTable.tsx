'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import {
  FiEdit2,
  FiHelpCircle,
  FiImage,
  FiPlus,
  FiPower,
} from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import { DisplayOrderControl } from '@/components/adminComp/Common/DisplayOrderControl'
import {
  useDeactivateProgram,
  usePrograms,
  useReactivateProgram,
  useReorderProgram,
  type Program,
} from '@/features/programs'
import { resolveProgramIconSrc } from '@/shared/constants/programIcons'
import {
  getNextDisplayOrder,
  sortByDisplayOrder,
} from '@/shared/utils/displayOrder'
import { ProgramFAQs } from '../ProgramFAQs/ProgramFAQs'
import { ProgramForm } from '../ProgramForm/ProgramForm'
import { ProgramImages } from '../ProgramImages/ProgramImages'

export function ProgramsTable() {
  const [locale, setLocale] = useState('en')
  const { data, isLoading } = usePrograms({
    PageNumber: 1,
    PageSize: 100,
    includeInactive: true,
    acceptLanguage: locale,
  })
  const deactivateMutation = useDeactivateProgram()
  const reactivateMutation = useReactivateProgram()
  const reorderMutation = useReorderProgram()

  const [formOpen, setFormOpen] = useState(false)
  const [imagesOpen, setImagesOpen] = useState(false)
  const [faqsOpen, setFaqsOpen] = useState(false)
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null)
  const [reorderingId, setReorderingId] = useState<number | null>(null)

  const programs = useMemo(
    () => sortByDisplayOrder(data?.data ?? []),
    [data?.data]
  )
  const nextDisplayOrder = useMemo(
    () => getNextDisplayOrder(programs),
    [programs]
  )

  const handleSaveOrder = (program: Program, nextOrder: number) => {
    setReorderingId(program.id)
    reorderMutation.mutate(
      {
        id: program.id,
        displayOrder: nextOrder,
        acceptLanguage: locale,
      },
      {
        onSuccess: () => {
          toast.success(`Order updated for ${program.name}`, {
            position: 'top-center',
          })
        },
        onSettled: () => setReorderingId(null),
      }
    )
  }

  const toggleStatus = (program: Program) => {
    if (program.isActive) {
      deactivateMutation.mutate(program.id, {
        onSuccess: () =>
          toast.success('Program deactivated', { position: 'top-center' }),
      })
    } else {
      reactivateMutation.mutate(program.id, {
        onSuccess: () =>
          toast.success('Program reactivated', { position: 'top-center' }),
      })
    }
  }

  return (
    <AdminShell
      title="Programs"
      subtitle="Manage spa programs, pricing, and images"
      locale={locale}
      onLocaleChange={setLocale}
    >
      <div className="mb-5 flex justify-end">
        <button
          type="button"
          onClick={() => {
            setSelectedProgram(null)
            setFormOpen(true)
          }}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#267D32] px-5 text-xs font-semibold text-white hover:bg-[#1A3419]"
        >
          <FiPlus size={15} />
          <span>Add Program</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            Loading programs...
          </div>
        ) : programs.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            No programs found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#1A3419]/10 bg-[#F6F3EC] text-[11px] font-semibold tracking-wider text-[#1A3419]/70 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Order</th>
                  <th className="px-5 py-3.5">Name</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A3419]/8">
                {programs.map((program) => {
                  const iconSrc = resolveProgramIconSrc(program.icon)
                  return (
                    <tr key={program.id} className="hover:bg-[#F8F8EF]/60">
                      <td className="px-5 py-3.5">
                        <DisplayOrderControl
                          key={`${program.id}-${program.displayOrder}`}
                          itemLabel={program.name}
                          displayOrder={program.displayOrder}
                          disabled={reorderMutation.isPending}
                          isSaving={
                            reorderMutation.isPending &&
                            reorderingId === program.id
                          }
                          onSave={(nextOrder) =>
                            handleSaveOrder(program, nextOrder)
                          }
                        />
                      </td>
                      <td className="px-5 py-3.5 font-medium">
                        <div className="flex items-center gap-2.5">
                          {iconSrc && (
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E5F2C5]/75">
                              <Image
                                src={iconSrc}
                                alt=""
                                width={18}
                                height={18}
                                unoptimized={/^https?:\/\//i.test(iconSrc)}
                                className="h-[18px] w-[18px] object-contain"
                              />
                            </span>
                          )}
                          <span>{program.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-[#1A3419]/75">
                        {program.categoryName || '—'}
                      </td>
                      <td className="px-5 py-3.5 font-semibold">
                        {program.currencyName} {program.price}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${program.isActive
                            ? 'bg-[#E5F2C5] text-[#1A3419]'
                            : 'bg-gray-100 text-gray-600'
                            }`}
                        >
                          {program.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProgram(program)
                              setImagesOpen(true)
                            }}
                            aria-label={`Images for ${program.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                          >
                            <FiImage size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProgram(program)
                              setFaqsOpen(true)
                            }}
                            aria-label={`FAQs for ${program.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                          >
                            <FiHelpCircle size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProgram(program)
                              setFormOpen(true)
                            }}
                            aria-label={`Edit ${program.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                          >
                            <FiEdit2 size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleStatus(program)}
                            aria-label={`Toggle ${program.name} status`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                          >
                            <FiPower size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {formOpen && (
        <ProgramForm
          key={selectedProgram?.id ?? 'new'}
          open={formOpen}
          program={selectedProgram}
          locale={locale}
          nextDisplayOrder={nextDisplayOrder}
          onClose={() => setFormOpen(false)}
        />
      )}

      {imagesOpen && selectedProgram && (
        <ProgramImages
          key={`img-${selectedProgram.id}`}
          open={imagesOpen}
          program={selectedProgram}
          locale={locale}
          onClose={() => setImagesOpen(false)}
        />
      )}

      {faqsOpen && selectedProgram && (
        <ProgramFAQs
          key={`faq-${selectedProgram.id}`}
          open={faqsOpen}
          program={selectedProgram}
          locale={locale}
          onClose={() => setFaqsOpen(false)}
        />
      )}
    </AdminShell>
  )
}
