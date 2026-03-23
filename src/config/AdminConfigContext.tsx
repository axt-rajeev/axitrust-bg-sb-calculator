import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { AdminConfig } from './types'
import { DEFAULT_CONFIG } from './defaults'

const STORAGE_KEY = 'axitrust-admin-config'

interface AdminConfigContextValue {
  config: AdminConfig
  updateConfig: (patch: Partial<AdminConfig>) => void
  updateHero: (patch: Partial<AdminConfig['hero']>) => void
  updateTrust: (patch: Partial<AdminConfig['trust']>) => void
  updateEducation: (patch: Partial<AdminConfig['education']>) => void
  updateCalculator: (patch: Partial<AdminConfig['calculator']>) => void
  updateResults: (patch: Partial<AdminConfig['results']>) => void
  updateHelp: (patch: Partial<AdminConfig['help']>) => void
  updateFooter: (patch: Partial<AdminConfig['footer']>) => void
  resetToDefaults: () => void
  saveConfig: () => void
  isDirty: boolean
}

const AdminConfigContext = createContext<AdminConfigContextValue | null>(null)

export function AdminConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<AdminConfig>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        // Deep merge with defaults to handle new fields added after initial save
        const merged = deepMerge(DEFAULT_CONFIG, parsed)
        // Union logos: keep cached logos but add any new defaults not in cache
        if (parsed.trust?.logos && DEFAULT_CONFIG.trust.logos) {
          const cachedNames = new Set((parsed.trust.logos as { name: string }[]).map(l => l.name))
          const newLogos = DEFAULT_CONFIG.trust.logos.filter(l => !cachedNames.has(l.name))
          merged.trust.logos = [...parsed.trust.logos, ...newLogos]
        }
        return merged
      }
    } catch {
      // ignore
    }
    return DEFAULT_CONFIG
  })
  const [isDirty, setIsDirty] = useState(false)

  const updateConfig = (patch: Partial<AdminConfig>) => {
    setConfig(prev => ({ ...prev, ...patch }))
    setIsDirty(true)
  }

  const updateHero = (patch: Partial<AdminConfig['hero']>) => {
    setConfig(prev => ({ ...prev, hero: { ...prev.hero, ...patch } }))
    setIsDirty(true)
  }

  const updateTrust = (patch: Partial<AdminConfig['trust']>) => {
    setConfig(prev => ({ ...prev, trust: { ...prev.trust, ...patch } }))
    setIsDirty(true)
  }

  const updateEducation = (patch: Partial<AdminConfig['education']>) => {
    setConfig(prev => ({ ...prev, education: { ...prev.education, ...patch } }))
    setIsDirty(true)
  }

  const updateCalculator = (patch: Partial<AdminConfig['calculator']>) => {
    setConfig(prev => ({ ...prev, calculator: { ...prev.calculator, ...patch } }))
    setIsDirty(true)
  }

  const updateResults = (patch: Partial<AdminConfig['results']>) => {
    setConfig(prev => ({ ...prev, results: { ...prev.results, ...patch } }))
    setIsDirty(true)
  }

  const updateHelp = (patch: Partial<AdminConfig['help']>) => {
    setConfig(prev => ({ ...prev, help: { ...prev.help, ...patch } }))
    setIsDirty(true)
  }

  const updateFooter = (patch: Partial<AdminConfig['footer']>) => {
    setConfig(prev => ({ ...prev, footer: { ...prev.footer, ...patch } }))
    setIsDirty(true)
  }

  const resetToDefaults = () => {
    setConfig(DEFAULT_CONFIG)
    localStorage.removeItem(STORAGE_KEY)
    setIsDirty(false)
  }

  const saveConfig = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
    setIsDirty(false)
  }

  // Auto-save on config change
  useEffect(() => {
    if (isDirty) {
      const timer = setTimeout(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
        setIsDirty(false)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [config, isDirty])

  return (
    <AdminConfigContext.Provider value={{
      config,
      updateConfig,
      updateHero,
      updateTrust,
      updateEducation,
      updateCalculator,
      updateResults,
      updateHelp,
      updateFooter,
      resetToDefaults,
      saveConfig,
      isDirty,
    }}>
      {children}
    </AdminConfigContext.Provider>
  )
}

export function useAdminConfig() {
  const ctx = useContext(AdminConfigContext)
  if (!ctx) throw new Error('useAdminConfig must be used within AdminConfigProvider')
  return ctx
}

// Deep merge utility — right side wins, but preserves nested keys not in right side
function deepMerge<T extends object>(base: T, override: Partial<T>): T {
  const result = { ...base }
  for (const key in override) {
    const val = override[key]
    if (val !== null && typeof val === 'object' && !Array.isArray(val) && typeof base[key] === 'object' && !Array.isArray(base[key])) {
      result[key] = deepMerge(base[key] as object, val as object) as T[typeof key]
    } else if (val !== undefined) {
      result[key] = val as T[typeof key]
    }
  }
  return result
}
