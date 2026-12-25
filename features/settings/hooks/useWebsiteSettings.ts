import { useMemo } from 'react'
import { useSettings } from './useSettings'

export function useWebsiteSettings() {
  const query = useSettings({ PageNumber: 1, PageSize: 100 })

  const settingsMap = useMemo(() => {
    const map = new Map<string, string>()
    for (const item of query.data?.data ?? []) {
      map.set(item.key, item.value)
    }
    return map
  }, [query.data?.data])

  const getSetting = (key: string, fallback: string) => {
    const value = settingsMap.get(key)
    return value && value.trim().length > 0 ? value : fallback
  }

  return {
    ...query,
    settingsMap,
    getSetting,
  }
}
