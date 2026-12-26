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

      <SettingForm
        open={drawerOpen}
        setting={selectedSetting}
        preset={selectedPreset}
        onClose={handleCloseDrawer}
      />
    </AdminShell>
  )
}
