'use client'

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
  useDeactivatePackage,
  usePackages,
  useReactivatePackage,
  useReorderPackage,
  type Package,
} from '@/features/packages'
import {
  getNextDisplayOrder,
  sortByDisplayOrder,
} from '@/shared/utils/displayOrder'
import { PackageFAQs } from '../PackageFAQs/PackageFAQs'
import { PackageForm } from '../PackageForm/PackageForm'
import { PackageImages } from '../PackageImages/PackageImages'

export function PackagesTable() {
  const [locale, setLocale] = useState('en')
  const { data, isLoading } = usePackages({
    PageNumber: 1,
    PageSize: 100,
    includeInactive: true,
    acceptLanguage: locale,
  })
  const deactivateMutation = useDeactivatePackage()
  const reactivateMutation = useReactivatePackage()
  const reorderMutation = useReorderPackage()

  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editing, setEditing] = useState<Package | null>(null)
  const [imagesTarget, setImagesTarget] = useState<Package | null>(null)
  const [faqsTarget, setFaqsTarget] = useState<Package | null>(null)
  const [reorderingId, setReorderingId] = useState<number | null>(null)

  const packages = useMemo(
    () => sortByDisplayOrder(data?.data ?? []),
    [data?.data]
  )
  const nextDisplayOrder = useMemo(
    () => getNextDisplayOrder(packages),
    [packages]
  )

  const handleSaveOrder = (pkg: Package, nextOrder: number) => {
    setReorderingId(pkg.id)
    reorderMutation.mutate(
      {
        id: pkg.id,
        displayOrder: nextOrder,
        acceptLanguage: locale,
      },
      {
        onSuccess: () => {
          toast.success(`Order updated for ${pkg.name}`, {
            position: 'top-center',
          })
        },
        onSettled: () => setReorderingId(null),
      }
    )
  }

  const toggleStatus = (pkg: Package) => {
    if (pkg.isActive) {
      deactivateMutation.mutate(pkg.id, {
        onSuccess: () =>
          toast.success('Package deactivated', { position: 'top-center' }),
      })
    } else {
      reactivateMutation.mutate(pkg.id, {
        onSuccess: () =>
          toast.success('Package reactivated', { position: 'top-center' }),
      })
    }
  }

  return (
    <AdminShell
      title="Packages"
      subtitle="Manage spa combo packages"
      locale={locale}
      onLocaleChange={setLocale}
    >
      <div className="mb-5 flex justify-end">
        <button
          type="button"
          onClick={() => {
            setEditing(null)
            setDrawerOpen(true)
          }}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#267D32] px-5 text-xs font-semibold text-white hover:bg-[#1A3419]"
        >
          <FiPlus size={15} />
          <span>Add Package</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            Loading packages...
          </div>
        ) : packages.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            No packages found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#1A3419]/10 bg-[#F6F3EC] text-[11px] font-semibold tracking-wider text-[#1A3419]/70 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Order</th>
                  <th className="px-5 py-3.5">Name</th>
                  <th className="px-5 py-3.5">Programs</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A3419]/8">
                {packages.map((pkg) => (
                  <tr key={pkg.id} className="hover:bg-[#F8F8EF]/60">
                    <td className="px-5 py-3.5">
                      <DisplayOrderControl
                        key={`${pkg.id}-${pkg.displayOrder}`}
                        itemLabel={pkg.name}
                        displayOrder={pkg.displayOrder}
                        disabled={reorderMutation.isPending}
                        isSaving={
                          reorderMutation.isPending && reorderingId === pkg.id
                        }
                        onSave={(nextOrder) => handleSaveOrder(pkg, nextOrder)}
                      />
                    </td>
                    <td className="px-5 py-3.5 font-medium">{pkg.name}</td>
                    <td className="px-5 py-3.5 text-[#1A3419]/75">
                      {pkg.programs?.length ?? 0}
                    </td>
                    <td className="px-5 py-3.5 font-semibold">
                      {pkg.currencyName} {pkg.priceAfterDiscount || pkg.price}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          pkg.isActive
                            ? 'bg-[#E5F2C5] text-[#1A3419]'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {pkg.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setImagesTarget(pkg)}
                          aria-label={`Images for ${pkg.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                        >
                          <FiImage size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setFaqsTarget(pkg)}
                          aria-label={`FAQs for ${pkg.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                        >
                          <FiHelpCircle size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(pkg)
                            setDrawerOpen(true)
                          }}
                          aria-label={`Edit ${pkg.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                        >
                          <FiEdit2 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleStatus(pkg)}
                          aria-label={`Toggle ${pkg.name} status`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 hover:border-[#267D32] hover:text-[#267D32]"
                        >
                          <FiPower size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {drawerOpen && (
        <PackageForm
          key={editing?.id ?? 'new'}
          open={drawerOpen}
          pkg={editing}
          locale={locale}
          nextDisplayOrder={nextDisplayOrder}
          onClose={() => setDrawerOpen(false)}
        />
      )}

      {imagesTarget && (
        <PackageImages
          key={`images-${imagesTarget.id}`}
          open={Boolean(imagesTarget)}
          pkg={imagesTarget}
          locale={locale}
          onClose={() => setImagesTarget(null)}
        />
      )}

      {faqsTarget && (
        <PackageFAQs
          key={`faqs-${faqsTarget.id}`}
          open={Boolean(faqsTarget)}
          pkg={faqsTarget}
          locale={locale}
          onClose={() => setFaqsTarget(null)}
        />
      )}
    </AdminShell>
  )
}
