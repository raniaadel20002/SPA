'use client'

import { useState } from 'react'
import { FiPlus } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import {
  useAdmins,
  useDeleteAdmin,
  useDemoteAdmin,
  usePromoteAdmin,
  type Admin,
} from '@/features/admins'
import {
  isSuperAdminRole,
  useCurrentAuthIdentity,
  useIsSuperAdmin,
} from '@/features/auth'
import { AdminForm } from '../AdminForm/AdminForm'
import {
  AdminRowActions,
  type AdminRowActionType,
} from './AdminRowActions'

type DrawerState =
  | { open: false }
  | { open: true; mode: 'create' | 'edit' | 'password'; admin: Admin | null }

type PendingRowAction = { adminId: number; action: AdminRowActionType } | null

export function AdminsTable() {
  const isSuperAdmin = useIsSuperAdmin()
  const currentIdentity = useCurrentAuthIdentity()

  const { data, isLoading } = useAdmins({ PageNumber: 1, PageSize: 50 })
  const deleteMutation = useDeleteAdmin()
  const promoteMutation = usePromoteAdmin()
  const demoteMutation = useDemoteAdmin()
  const [drawer, setDrawer] = useState<DrawerState>({ open: false })
  const [pendingAction, setPendingAction] = useState<PendingRowAction>(null)

  const admins = data?.data ?? []
  const isActionPending =
    deleteMutation.isPending ||
    promoteMutation.isPending ||
    demoteMutation.isPending

  const isCurrentUser = (admin: Admin) =>
    (currentIdentity.adminId !== null && currentIdentity.adminId === admin.id) ||
    Boolean(
      currentIdentity.email &&
        admin.email &&
        currentIdentity.email.toLowerCase() === admin.email.trim().toLowerCase()
    )

  const executePromote = (admin: Admin) => {
    if (!isSuperAdmin || isSuperAdminRole(admin.role)) return
    setPendingAction(null)
    promoteMutation.mutate(admin.id, {
      onSuccess: (res) => {
        toast.success(
          res.message ||
            `${admin.firstName} ${admin.lastName} promoted to SuperAdmin`,
          { position: 'top-center' }
        )
      },
    })
  }

  const executeDemote = (admin: Admin) => {
    if (!isSuperAdmin || !isSuperAdminRole(admin.role)) return
    setPendingAction(null)
    demoteMutation.mutate(admin.id, {
      onSuccess: (res) => {
        toast.success(
          res.message ||
            `${admin.firstName} ${admin.lastName} demoted to Admin`,
          { position: 'top-center' }
        )
      },
    })
  }

  const executeDelete = (admin: Admin) => {
    if (!isSuperAdmin) return
    setPendingAction(null)
    deleteMutation.mutate(admin.id, {
      onSuccess: () => {
        toast.success('Admin deleted', { position: 'top-center' })
      },
    })
  }

  return (
    <AdminShell
      title="Admins"
      subtitle="SuperAdmin-only administrator management and role permissions"
      requireSuperAdmin
    >
      <div className="mb-5 flex justify-end">
        <button
          type="button"
          onClick={() => {
            setPendingAction(null)
            setDrawer({ open: true, mode: 'create', admin: null })
          }}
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
                {admins.map((admin) => {
                  const targetIsSuperAdmin = isSuperAdminRole(admin.role)
                  const selfRow = isCurrentUser(admin)
                  const rowPending =
                    pendingAction?.adminId === admin.id
                      ? pendingAction.action
                      : null

                  return (
                    <tr key={admin.id} className="hover:bg-[#F8F8EF]/60">
                      <td className="px-5 py-3.5 font-medium">
                        <span>
                          {admin.firstName} {admin.lastName}
                        </span>
                        {selfRow && (
                          <span className="ml-2 rounded-full bg-[#F6F3EC] px-2 py-0.5 text-[10.5px] font-semibold text-[#1A3419]/75">
                            You
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-[#1A3419]/75">
                        {admin.email}
                      </td>
                      <td className="px-5 py-3.5 text-[#1A3419]/75">
                        {admin.phone}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            targetIsSuperAdmin
                              ? 'bg-[#1A3419] text-[#BDE64A]'
                              : 'bg-[#E5F2C5] text-[#1A3419]'
                          }`}
                        >
                          {admin.role || 'Admin'}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex flex-wrap justify-end gap-2">
                          <AdminRowActions
                            admin={admin}
                            targetIsSuperAdmin={targetIsSuperAdmin}
                            selfRow={selfRow}
                            pendingAction={rowPending}
                            isActionPending={isActionPending}
                            onRequestAction={(action) =>
                              setPendingAction({ adminId: admin.id, action })
                            }
                            onCancelAction={() => setPendingAction(null)}
                            onConfirmPromote={() => executePromote(admin)}
                            onConfirmDemote={() => executeDemote(admin)}
                            onConfirmDelete={() => executeDelete(admin)}
                            onEdit={() =>
                              setDrawer({ open: true, mode: 'edit', admin })
                            }
                            onUpdatePassword={() =>
                              setDrawer({ open: true, mode: 'password', admin })
                            }
                          />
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

      {drawer.open && isSuperAdmin && (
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
