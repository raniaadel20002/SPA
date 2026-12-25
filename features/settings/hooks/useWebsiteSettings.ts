import { useMemo } from 'react'
import { useSettings } from './useSettings'

export function isHiddenSettingValue(value?: string | null): boolean {
  return Boolean(value?.trim().startsWith('#'))
}

export function useWebsiteSettings() {
  const query = useSettings({ PageNumber: 1, PageSize: 100 })

  const settingsMap = useMemo(() => {
    const map = new Map<string, string>()
    for (const item of query.data?.data ?? []) {
      map.set(item.key, item.value)
    }
    return map
  }, [query.data?.data])

  const isSettingHidden = (key: string): boolean => {
    return isHiddenSettingValue(settingsMap.get(key))
  }

  const getSetting = (key: string, fallback: string) => {
    const value = settingsMap.get(key)
    return value && value.trim().length > 0 ? value : fallback
  }

  const getVisibleSetting = (key: string, fallback: string): string | null => {
    const rawValue = settingsMap.get(key)
    if (isHiddenSettingValue(rawValue)) {
      return null
    }
    return rawValue && rawValue.trim().length > 0 ? rawValue : fallback
  }

  return {
    ...query,
    settingsMap,
    isSettingHidden,
    getSetting,
    getVisibleSetting,
  }
}
