'use client'

import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { AdminDrawer } from '@/components/adminComp/Common/AdminDrawer'
import {
  useCreateSetting,
  useUpdateSetting,
  type WebsiteSettingDefinition,
} from '@/features/settings'
import type { Setting } from '@/features/settings/types'

interface SettingFormProps {
  open: boolean
  setting: Setting | null
  preset?: WebsiteSettingDefinition | null
  onClose: () => void
}

interface SettingFormBodyProps {
  setting: Setting | null
  preset?: WebsiteSettingDefinition | null
  onClose: () => void
}

function SettingFormBody({ setting, preset, onClose }: SettingFormBodyProps) {
  const isEditing = Boolean(setting)
  const [keyName, setKeyName] = useState(setting?.key ?? preset?.key ?? '')
  const [value, setValue] = useState(
    setting?.value ?? preset?.defaultValue ?? ''
  )

  const createMutation = useCreateSetting({
    onSuccess: () => {
      toast.success('Setting saved successfully', { position: 'top-center' })
      onClose()
    },
  })

  const updateMutation = useUpdateSetting({
    onSuccess: () => {
      toast.success('Setting updated successfully', { position: 'top-center' })
      onClose()
    },
  })

  const isPending = createMutation.isPending || updateMutation.isPending

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedKey = keyName.trim()
    const trimmedValue = value.trim()

    if (!trimmedKey) {
      toast.error('Setting key is required', { position: 'top-center' })
      return
    }

    if (!trimmedValue) {
      toast.error('Setting value is required', { position: 'top-center' })
      return
    }

    if (setting) {
      updateMutation.mutate({
        id: setting.id,
        key: trimmedKey,
        value: trimmedValue,
      })
      return
    }

    createMutation.mutate({
      key: trimmedKey,
      value: trimmedValue,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="setting-key"
          className="mb-1.5 block text-xs font-semibold tracking-wider text-[#1A3419]/75 uppercase"
        >
          Key
        </label>
        <input
          id="setting-key"
          type="text"
          value={keyName}
          onChange={(e) => setKeyName(e.target.value)}
          placeholder="e.g. contact_phone"
          disabled={isPending || Boolean(preset)}
          className="w-full rounded-xl border border-[#1A3419]/15 bg-white px-4 py-2.5 text-sm text-[#1A3419] placeholder:text-[#1A3419]/40 focus:border-[#267D32] focus:outline-none disabled:bg-[#F6F3EC] disabled:opacity-75"
        />
        <p className="mt-1.5 text-xs text-[#1A3419]/60">
          {preset
            ? preset.description
            : 'Unique identifier used to look up this setting via the Settings API.'}
        </p>
      </div>

      <div>
        <label
          htmlFor="setting-value"
          className="mb-1.5 block text-xs font-semibold tracking-wider text-[#1A3419]/75 uppercase"
        >
          Value
        </label>
        <textarea
          id="setting-value"
          rows={preset?.multiline ? 5 : 3}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter setting value"
          disabled={isPending}
          className="w-full rounded-xl border border-[#1A3419]/15 bg-white px-4 py-2.5 text-sm text-[#1A3419] placeholder:text-[#1A3419]/40 focus:border-[#267D32] focus:outline-none disabled:opacity-60"
        />
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-[#1A3419]/10 pt-4">
        <button
          type="button"
          onClick={onClose}
          disabled={isPending}
          className="rounded-full border border-[#1A3419]/15 bg-white px-5 py-2 text-sm font-medium text-[#1A3419] transition-colors hover:bg-[#F6F3EC] disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="rounded-full bg-[#267D32] px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1f6729] disabled:opacity-60"
        >
          {isPending
            ? isEditing
              ? 'Saving...'
              : 'Creating...'
            : isEditing
              ? 'Save Changes'
              : 'Save Setting'}
        </button>
      </div>
    </form>
  )
}

export function SettingForm({
  open,
  setting,
  preset,
  onClose,
}: SettingFormProps) {
  const title = setting
    ? `Edit ${preset?.label ?? 'Setting'}`
    : preset
      ? `Configure ${preset.label}`
      : 'Add Setting'

  const subtitle = setting
    ? `Update value for "${setting.key}"`
    : preset
      ? `Save "${preset.key}" to override the default website value`
      : 'Create a new key-value website setting'

  return (
    <AdminDrawer open={open} onClose={onClose} title={title} subtitle={subtitle}>
      {open && (
        <SettingFormBody
          key={setting?.id ?? preset?.key ?? 'new-setting'}
          setting={setting}
          preset={preset}
          onClose={onClose}
        />
      )}
    </AdminDrawer>
  )
}
