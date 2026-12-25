'use client'

import { useMemo, useState } from 'react'
import { FiEdit2, FiPlus, FiSearch, FiTrash2 } from 'react-icons/fi'
import { toast } from 'sonner'
import { AdminShell } from '@/components/adminComp/Common/AdminShell'
import { SettingForm } from '@/components/adminComp/Settings/SettingForm/SettingForm'
import { WebsiteSettingsSections } from '@/components/adminComp/Settings/SettingsList/WebsiteSettingsSections'
import {
  useDeleteSetting,
  useSettings,
  type WebsiteSettingDefinition,
} from '@/features/settings'
import type { Setting } from '@/features/settings/types'
import { extractApiErrorMessage } from '@/shared/utils/apiError'

function formatTimestamp(value: string | null | undefined) {
  if (!value) {
    return '—'
  }
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }
  return date.toLocaleString()
}

export function SettingsList() {
  const [searchTerm, setSearchTerm] = useState('')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selectedSetting, setSelectedSetting] = useState<Setting | null>(null)
  const [selectedPreset, setSelectedPreset] =
    useState<WebsiteSettingDefinition | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  const settingsQuery = useSettings({ PageNumber: 1, PageSize: 100 })

  const deleteMutation = useDeleteSetting({
    onSuccess: () => {
      toast.success('Setting deleted successfully', { position: 'top-center' })
      setConfirmDeleteId(null)
    },
  })

  const settingsByKey = useMemo(() => {
    const map = new Map<string, Setting>()
    for (const item of settingsQuery.data?.data ?? []) {
      map.set(item.key, item)
    }
    return map
  }, [settingsQuery.data?.data])

  const filteredSettings = useMemo(() => {
    const items = settingsQuery.data?.data ?? []
    const query = searchTerm.trim().toLowerCase()
    if (!query) {
      return items
    }
    return items.filter(
      (item) =>
        item.key.toLowerCase().includes(query) ||
        item.value.toLowerCase().includes(query)
    )
  }, [settingsQuery.data?.data, searchTerm])

  const handleOpenCreate = () => {
    setSelectedSetting(null)
    setSelectedPreset(null)
    setDrawerOpen(true)
  }

  const handleOpenEdit = (setting: Setting) => {
    setSelectedSetting(setting)
    setSelectedPreset(null)
    setDrawerOpen(true)
  }

  const handleConfigureWebsiteSetting = (
    definition: WebsiteSettingDefinition,
    existing: Setting | null
  ) => {
    setSelectedSetting(existing)
    setSelectedPreset(definition)
    setDrawerOpen(true)
  }

  const handleCloseDrawer = () => {
    setDrawerOpen(false)
    setSelectedSetting(null)
    setSelectedPreset(null)
  }

  return (
    <AdminShell
      title="Settings"
      subtitle="Manage website content, contact details, hours, social links, and custom settings"
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <FiSearch
            size={16}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#1A3419]/45"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search website or custom settings..."
            className="w-full rounded-full border border-[#1A3419]/15 bg-white py-2.5 pr-4 pl-10 text-sm text-[#1A3419] placeholder:text-[#1A3419]/45 focus:border-[#267D32] focus:outline-none"
          />
        </div>
      </div>

      <WebsiteSettingsSections
        settingsByKey={settingsByKey}
        searchTerm={searchTerm}
        onConfigure={handleConfigureWebsiteSetting}
      />

      <div className="mb-3">
        <h2 className="font-serif text-xl font-medium text-[#1A3419]">
          Saved Backend Settings
        </h2>
        <p className="text-xs text-[#1A3419]/65">
          All key-value entries currently persisted in the backend Settings API.
        </p>
      </div>

      {settingsQuery.isLoading ? (
        <div className="rounded-2xl border border-[#1A3419]/10 bg-white/80 p-8 text-center text-sm text-[#1A3419]/70">
          Loading settings...
        </div>
      ) : settingsQuery.isError ? (
        <div className="rounded-2xl border border-red-200 bg-red-50/70 p-6 text-sm text-red-700">
          {extractApiErrorMessage(settingsQuery.error)}
        </div>
      ) : filteredSettings.length === 0 ? (
        <div className="rounded-2xl border border-[#1A3419]/10 bg-white/80 p-10 text-center">
          <p className="font-serif text-xl text-[#1A3419]">
            {searchTerm.trim()
              ? 'No matching saved settings found'
              : 'No saved settings in backend yet'}
          </p>
          <p className="mt-1.5 text-sm text-[#1A3419]/65">
            {searchTerm.trim()
              ? 'Try adjusting your search query.'
              : 'Configure any website setting above or add a custom key-value setting.'}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white/90">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#1A3419]/10 bg-[#F6F3EC] text-xs font-semibold tracking-wider text-[#1A3419]/70 uppercase">
                <tr>
                  <th className="px-5 py-3.5">Key</th>
                  <th className="px-5 py-3.5">Value</th>
                  <th className="px-5 py-3.5">Updated</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A3419]/10">
                {filteredSettings.map((setting) => {
                  const isConfirming = confirmDeleteId === setting.id
                  const isDeleting =
                    deleteMutation.isPending &&
                    deleteMutation.variables === setting.id

                  return (
                    <tr
                      key={setting.id}
                      className="transition-colors hover:bg-[#F8F8EF]/70"
                    >
                      <td className="px-5 py-4 align-top font-mono text-xs font-semibold text-[#1A3419]">
                        {setting.key}
                      </td>
                      <td className="max-w-md px-5 py-4 align-top break-words text-[#1A3419]/85">
                        {setting.value}
                      </td>
                      <td className="px-5 py-4 align-top text-xs whitespace-nowrap text-[#1A3419]/60">
                        {formatTimestamp(setting.updatedAt ?? setting.createdAt)}
                      </td>
                      <td className="px-5 py-4 align-top text-right whitespace-nowrap">
                        {isConfirming ? (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => deleteMutation.mutate(setting.id)}
                              disabled={isDeleting}
                              className="rounded-full bg-red-600 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
                            >
                              {isDeleting ? 'Deleting...' : 'Confirm'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              disabled={isDeleting}
                              className="rounded-full border border-[#1A3419]/15 bg-white px-3 py-1 text-xs font-medium text-[#1A3419] hover:bg-[#F6F3EC] disabled:opacity-50"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEdit(setting)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#1A3419]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#1A3419] transition-colors hover:border-[#267D32]/40 hover:text-[#267D32]"
                            >
                              <FiEdit2 size={13} />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(setting.id)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-50"
                            >
                              <FiTrash2 size={13} />
                              <span>Delete</span>
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <SettingForm
        open={drawerOpen}
        setting={selectedSetting}
        preset={selectedPreset}
        onClose={handleCloseDrawer}
      />
    </AdminShell>
  )
}
