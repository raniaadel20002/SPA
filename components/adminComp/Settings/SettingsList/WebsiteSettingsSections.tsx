'use client'

import { FiEdit2, FiSliders } from 'react-icons/fi'
import {
  isHiddenSettingValue,
  WEBSITE_SETTINGS_CATALOG,
  type WebsiteSettingDefinition,
  type WebsiteSettingGroup,
} from '@/features/settings'
import type { Setting } from '@/features/settings/types'

interface WebsiteSettingsSectionsProps {
  settingsByKey: Map<string, Setting>
  searchTerm: string
  onConfigure: (
    definition: WebsiteSettingDefinition,
    existing: Setting | null
  ) => void
}

const GROUPS: ReadonlyArray<WebsiteSettingGroup> = [
  'Contact & WhatsApp',
  'Locations & Hours',
  'Social Links',
  'Footer & Brand',
  'About Page',
  'Home - Why Choose Us',
]

export function WebsiteSettingsSections({
  settingsByKey,
  searchTerm,
  onConfigure,
}: WebsiteSettingsSectionsProps) {
  const query = searchTerm.trim().toLowerCase()

  const filteredCatalog = query
    ? WEBSITE_SETTINGS_CATALOG.filter(
        (item) =>
          item.label.toLowerCase().includes(query) ||
          item.key.toLowerCase().includes(query) ||
          item.group.toLowerCase().includes(query) ||
          (settingsByKey.get(item.key)?.value ?? item.defaultValue)
            .toLowerCase()
            .includes(query)
      )
    : WEBSITE_SETTINGS_CATALOG

  if (filteredCatalog.length === 0) {
    return null
  }

  return (
    <div className="mb-8 space-y-6">
      {GROUPS.map((group) => {
        const items = filteredCatalog.filter((item) => item.group === group)
        if (items.length === 0) {
          return null
        }

        return (
          <section
            key={group}
            className="overflow-hidden rounded-2xl border border-[#1A3419]/10 bg-white/90"
          >
            <div className="flex items-center gap-2 border-b border-[#1A3419]/10 bg-[#F6F3EC] px-5 py-3.5">
              <FiSliders size={15} className="text-[#267D32]" />
              <h2 className="font-serif text-lg font-medium text-[#1A3419]">
                {group}
              </h2>
            </div>

            <div className="divide-y divide-[#1A3419]/10">
              {items.map((item) => {
                const existing = settingsByKey.get(item.key) ?? null
                const effectiveValue = existing?.value ?? item.defaultValue
                const isHidden = isHiddenSettingValue(effectiveValue)

                return (
                  <div
                    key={item.key}
                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-[#1A3419]">
                          {item.label}
                        </span>
                        <span className="rounded-md bg-[#F6F3EC] px-2 py-0.5 font-mono text-[11px] text-[#1A3419]/70">
                          {item.key}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                            existing
                              ? 'bg-[#E5F2C5] text-[#1A3419]'
                              : 'bg-[#1A3419]/8 text-[#1A3419]/65'
                          }`}
                        >
                          {existing ? 'Saved in Backend' : 'Default Value'}
                        </span>
                        {isHidden && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10.5px] font-semibold text-amber-800">
                            Hidden on Website
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#1A3419]/60">
                        {item.description}
                      </p>
                      <p className="mt-2 rounded-lg bg-[#F8F8EF] px-3 py-2 text-xs break-words text-[#1A3419]/85">
                        {effectiveValue}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onConfigure(item, existing)}
                      className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#1A3419]/15 bg-white px-3.5 py-1.5 text-xs font-medium text-[#1A3419] transition-colors hover:border-[#267D32]/40 hover:text-[#267D32]"
                    >
                      <FiEdit2 size={13} />
                      <span>{existing ? 'Edit' : 'Configure'}</span>
                    </button>
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
