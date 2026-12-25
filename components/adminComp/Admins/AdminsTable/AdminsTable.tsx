'use client'

import { useState } from 'react'
import { FiEdit2, FiKey, FiPlus, FiTrash2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import { useAdmins, useDeleteAdmin, type Admin } from '@/features/admins'
import { AdminForm } from '../AdminForm/AdminForm'

type DrawerState =
  | { open: false }
  | { open: true; mode: 'create' | 'edit' | 'password'; admin: Admin | null }

export function AdminsTable() {
  const { data, isLoading } = useAdmins({ PageNumber: 1, PageSize: 50 })
  const deleteMutation = useDeleteAdmin()
  const [drawer, setDrawer] = useState<DrawerState>({ open: false })

  const admins = data?.data ?? []

  const handleDelete = (admin: Admin) => {
    if (!window.confirm(`Delete admin ${admin.firstName} ${admin.lastName}?`)) {
      return
    }
    deleteMutation.mutate(admin.id, {
      onSuccess: () => {
        toast.success('Admin deleted', { position: 'top-center' })
      },
    })
  }

  return (
    <AdminShell title="Admins" subtitle="Manage administrator accounts">
      <div className="mb-5 flex justify-end">
        <button
          type="button"
          onClick={() =>
            setDrawer({ open: true, mode: 'create', admin: null })
          }
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#267D32] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#1A3419]"
        >
          <FiPlus size={15} />
          <span>Add Admin</span>
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white">
        {isLoading ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            Loading admins...
          </div>
        ) : admins.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#1A3419]/65">
            No admins found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#1A3419]/10 bg-[#F6F3EC] text-[11px] font-semibold tracking-wider text-[#1A3419]/70 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Name</th>
                  <th className="px-5 py-3.5">Email</th>
                  <th className="px-5 py-3.5">Phone</th>
                  <th className="px-5 py-3.5">Role</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A3419]/8">
                {admins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-[#F8F8EF]/60">
                    <td className="px-5 py-3.5 font-medium">
                      {admin.firstName} {admin.lastName}
                    </td>
                    <td className="px-5 py-3.5 text-[#1A3419]/75">
                      {admin.email}
                    </td>
                    <td className="px-5 py-3.5 text-[#1A3419]/75">
                      {admin.phone}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded-full bg-[#E5F2C5] px-2.5 py-0.5 text-xs font-semibold text-[#1A3419]">
                        {admin.role}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setDrawer({ open: true, mode: 'edit', admin })
                          }
                          aria-label={`Edit ${admin.firstName}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 text-[#1A3419] hover:border-[#267D32] hover:text-[#267D32]"
                        >
                          <FiEdit2 size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDrawer({ open: true, mode: 'password', admin })
                          }
                          aria-label={`Update password for ${admin.firstName}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1A3419]/15 text-[#1A3419] hover:border-[#267D32] hover:text-[#267D32]"
                        >
                          <FiKey size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(admin)}
                          disabled={deleteMutation.isPending}
                          aria-label={`Delete ${admin.firstName}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-700 hover:bg-red-50 disabled:opacity-50"
                        >
                          <FiTrash2 size={14} />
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

      {drawer.open && (
        <AdminForm
          key={`${drawer.mode}-${drawer.admin?.id ?? 'new'}`}
          open={drawer.open}
          mode={drawer.mode}
          admin={drawer.admin}
          onClose={() => setDrawer({ open: false })}
        />
      )}
    </AdminShell>
  )
}
