'use client'

import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import { PasswordInput } from '@/components/adminComp/Common/PasswordInput'
import {
  useCreateAdmin,
  useUpdateAdmin,
  type Admin,
} from '@/features/admins'
import { useUpdatePassword } from '@/features/auth'

interface AdminFormProps {
  open: boolean
  mode: 'create' | 'edit' | 'password'
  admin: Admin | null
  onClose: () => void
}

export function AdminForm({ open, mode, admin, onClose }: AdminFormProps) {
  const [firstName, setFirstName] = useState(admin?.firstName ?? '')
  const [lastName, setLastName] = useState(admin?.lastName ?? '')
  const [email, setEmail] = useState(admin?.email ?? '')
  const [phone, setPhone] = useState(admin?.phone ?? '')
  const [nationality, setNationality] = useState(admin?.nationality ?? '')
  const [notes, setNotes] = useState(admin?.notes ?? '')
  const [password, setPassword] = useState('')
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const createMutation = useCreateAdmin()
  const updateMutation = useUpdateAdmin()
  const passwordMutation = useUpdatePassword()

  const isPending =
    createMutation.isPending ||
    updateMutation.isPending ||
    passwordMutation.isPending

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (mode === 'create') {
      createMutation.mutate(
        {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          nationality: nationality.trim(),
          password,
          notes: notes.trim(),
        },
        {
          onSuccess: () => {
            toast.success('Admin created', { position: 'top-center' })
            onClose()
          },
        }
      )
      return
    }

    if (mode === 'edit' && admin) {
      updateMutation.mutate(
        {
          id: admin.id,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          phone: phone.trim(),
        },
        {
          onSuccess: () => {
            toast.success('Admin updated', { position: 'top-center' })
            onClose()
          },
        }
      )
      return
    }

    if (mode === 'password' && admin) {
      passwordMutation.mutate(
        {
          adminId: admin.id,
          oldPassword,
          newPassword,
        },
        {
          onSuccess: () => {
            toast.success('Password updated', { position: 'top-center' })
            onClose()
          },
        }
      )
    }
  }

  const title =
    mode === 'create'
      ? 'Add Admin'
      : mode === 'edit'
        ? 'Edit Admin'
        : 'Update Password'

  return (
    <AdminDrawer
      open={open}
      title={title}
      subtitle={admin ? `${admin.firstName} ${admin.lastName}` : undefined}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'password' ? (
          <>
            <div>
              <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
                Current Password *
              </label>
              <PasswordInput
                required
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                showLabel="Show current password"
                hideLabel="Hide current password"
                className="h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white pr-10 pl-3.5 text-sm focus:border-[#267D32] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
                New Password *
              </label>
              <PasswordInput
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                showLabel="Show new password"
                hideLabel="Hide new password"
                className="h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white pr-10 pl-3.5 text-sm focus:border-[#267D32] focus:outline-none"
              />
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
                  First Name *
                </label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
                  Last Name *
                </label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
                Phone *
              </label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
              />
            </div>

            {mode === 'create' && (
              <>
                <div>
                  <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
                    Nationality *
                  </label>
                  <input
                    type="text"
                    required
                    value={nationality}
                    onChange={(e) => setNationality(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 text-sm focus:border-[#267D32] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
                    Password *
                  </label>
                  <PasswordInput
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-10 w-full rounded-xl border border-[#1A3419]/15 bg-white pr-10 pl-3.5 text-sm focus:border-[#267D32] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold tracking-[0.14em] text-[#1A3419]/75 uppercase">
                    Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1A3419]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#267D32] focus:outline-none"
                  />
                </div>
              </>
            )}
          </>
        )}

        <div className="flex items-center justify-end gap-3 border-t border-[#1A3419]/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-full border border-[#1A3419]/20 bg-white px-5 text-xs font-semibold text-[#1A3419] hover:border-[#1A3419]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="h-10 rounded-full bg-[#267D32] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#1A3419] disabled:opacity-60"
          >
            {isPending ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>
    </AdminDrawer>
  )
}
