import * as React from 'react'
import type { CustSearchStorage, EngineDefinition } from '../../types.ts'
import { fetchConfig, saveConfig } from '../api.ts'
import { describeApiError } from './apiError.ts'

/** A credential edit the user has typed or marked for removal but not saved. */
export interface KeyUpdate {
  keyRef: string
  value: string
}

/** Result returned by {@link ConfigDraft.save}. */
export interface SaveResult {
  ok: boolean
  clearedCount: number
}

/** Result returned by {@link ConfigDraft.refresh}. */
export interface RefreshResult {
  ok: boolean
  mode: 'full' | 'statusOnly'
  error?: string
}

/** The page's outward state and commands. */
export interface ConfigDraft {
  /** Current edits; null until the first load finishes. */
  draft: CustSearchStorage | null
  /** What the host last accepted. */
  saved: CustSearchStorage | null
  /** Engine display facts from the host. */
  definitions: EngineDefinition[]
  /** Host `web.searchProvider` override when explicitly set. */
  selectedSearchProvider: string | undefined
  /** True until the first load settles. */
  loading: boolean
  /** True while a manual refresh is in flight. */
  refreshing: boolean
  /** True while a save is in flight. */
  saving: boolean
  /** Load error from the initial fetch, already translated. */
  loadError: string | null
  /** Save error from the latest save attempt, already translated. */
  saveError: string | null
  /** Unsaved credential edits, keyed by engine id. */
  keyUpdates: Record<string, KeyUpdate>
  /** Raw text the user has typed into each engine's key field. */
  keyInputs: Record<string, string>
  /** Engine ids whose pending edit would clear a stored credential. */
  clearedEngineIds: string[]
  /** Whether any config field, order, or API key input differs from saved. */
  dirty: boolean
  /** Whether saving is needed (dirty config or pending credential clears). */
  hasPendingChanges: boolean
  /** Replace the whole engine order (drag and drop / move buttons). */
  reorder(order: string[]): void
  /** Enable or disable one engine. */
  setEnabled(engineId: string, enabled: boolean): void
  /** Replace one engine's configuration patch. */
  setEngineConfig(engineId: string, patch: Record<string, unknown>): void
  /** Record a typed credential value for one engine. */
  setKeyInput(engineId: string, value: string, defaultKeyRef?: string): void
  /** Update an engine's keyRef and keep any pending key update aligned. */
  setKeyRef(engineId: string, keyRef: string, defaultKeyRef?: string): void
  /** Mark one engine's stored credential for removal on the next save. */
  clearKey(engineId: string, defaultKeyRef?: string): void
  /** Undo a pending removal. */
  undoClearKey(engineId: string): void
  /** Set the global default budget. */
  setDefaultTimeout(ms: number): void
  /** Clear the save error banner. */
  clearSaveError(): void
  /** Revert all unsaved edits back to the last saved configuration. */
  discard(): void
  /** Persist the draft. */
  save(): Promise<SaveResult>
  /** Full reload (used on initial load and load-error retry). */
  reload(): Promise<void>
  /**
   * Smart refresh: reloads everything when clean, or only updates credential
   * definitions and `selectedSearchProvider` when unsaved drafts exist.
   */
  refresh(): Promise<RefreshResult>
}

/** Whether one engine's slice differs from the saved one. */
function sliceDiffers(
  a: Record<string, unknown> | undefined,
  b: Record<string, unknown> | undefined,
): boolean {
  const left = a ?? {}
  const right = b ?? {}
  const keys = new Set([...Object.keys(left), ...Object.keys(right)])
  for (const key of keys) {
    const lv = left[key]
    const rv = right[key]
    if (Array.isArray(lv) || Array.isArray(rv)) {
      const la = Array.isArray(lv) ? lv : []
      const ra = Array.isArray(rv) ? rv : []
      if (la.length !== ra.length) return true
      for (let i = 0; i < la.length; i++) {
        if (la[i] !== ra[i]) return true
      }
      continue
    }
    if (lv !== rv) return true
  }
  return false
}

export function useConfigDraft(
  t: (key: string, params?: Record<string, unknown>) => string,
): ConfigDraft {
  const [draft, setDraft] = React.useState<CustSearchStorage | null>(null)
  const [saved, setSaved] = React.useState<CustSearchStorage | null>(null)
  const [definitions, setDefinitions] = React.useState<EngineDefinition[]>([])
  const [selectedSearchProvider, setSelectedSearchProvider] = React.useState<
    string | undefined
  >(undefined)
  const [keyInputs, setKeyInputs] = React.useState<Record<string, string>>({})
  const [keyUpdates, setKeyUpdates] = React.useState<Record<string, KeyUpdate>>(
    {},
  )
  const [loading, setLoading] = React.useState<boolean>(true)
  const [refreshing, setRefreshing] = React.useState<boolean>(false)
  const [saving, setSaving] = React.useState<boolean>(false)
  const [loadError, setLoadError] = React.useState<string | null>(null)
  const [saveError, setSaveError] = React.useState<string | null>(null)

  const tRef = React.useRef(t)
  tRef.current = t

  const reset = React.useCallback((config: CustSearchStorage) => {
    setDraft(config)
    setSaved(config)
    setKeyInputs({})
    setKeyUpdates({})
    setLoadError(null)
    setSaveError(null)
  }, [])

  const reload = React.useCallback(async () => {
    try {
      setLoading(true)
      setLoadError(null)
      const data = await fetchConfig()
      setDefinitions(data.definitions)
      setSelectedSearchProvider(data.selectedSearchProvider)
      reset(data.config)
    } catch (caught) {
      setLoadError(describeApiError(caught, tRef.current))
    } finally {
      setLoading(false)
    }
  }, [reset])

  React.useEffect(() => {
    void reload()
  }, [reload])

  const beginEdit = React.useCallback(() => {
    setSaveError(null)
  }, [])

  const reorder = React.useCallback(
    (order: string[]) => {
      setDraft((current) =>
        current === null ? current : { ...current, enginesOrder: order },
      )
      beginEdit()
    },
    [beginEdit],
  )

  const setDefaultTimeout = React.useCallback(
    (ms: number) => {
      setDraft((current) =>
        current === null ? current : { ...current, defaultTimeout: ms },
      )
      beginEdit()
    },
    [beginEdit],
  )

  const setEnabled = React.useCallback(
    (engineId: string, enabled: boolean) => {
      setDraft((current) => {
        if (current === null) return current
        const order = enabled
          ? current.enginesOrder.includes(engineId)
            ? current.enginesOrder
            : [...current.enginesOrder, engineId]
          : current.enginesOrder.filter((id) => id !== engineId)
        return { ...current, enginesOrder: order }
      })
      beginEdit()
    },
    [beginEdit],
  )

  const setEngineConfig = React.useCallback(
    (engineId: string, patch: Record<string, unknown>) => {
      setDraft((current) => {
        if (current === null) return current
        return {
          ...current,
          engineConfigs: {
            ...current.engineConfigs,
            [engineId]: {
              ...(current.engineConfigs[engineId] ?? {}),
              ...patch,
            },
          },
        }
      })
      beginEdit()
    },
    [beginEdit],
  )

  const setKeyRef = React.useCallback(
    (engineId: string, keyRef: string, defaultKeyRef?: string) => {
      setDraft((current) => {
        if (current === null) return current
        return {
          ...current,
          engineConfigs: {
            ...current.engineConfigs,
            [engineId]: {
              ...(current.engineConfigs[engineId] ?? {}),
              keyRef,
            },
          },
        }
      })
      const target = keyRef.trim() || defaultKeyRef
      setKeyUpdates((previous) => {
        const existing = previous[engineId]
        if (!existing || !target) return previous
        return {
          ...previous,
          [engineId]: { ...existing, keyRef: target },
        }
      })
      beginEdit()
    },
    [beginEdit],
  )

  const setKeyInput = React.useCallback(
    (engineId: string, value: string, defaultKeyRef?: string) => {
      setKeyInputs((previous) => ({ ...previous, [engineId]: value }))
      const target =
        (draft?.engineConfigs[engineId]?.keyRef as string | undefined) ||
        defaultKeyRef
      if (target) {
        if (value === '') {
          setKeyUpdates((previous) => {
            if (!(engineId in previous)) return previous
            const next = { ...previous }
            delete next[engineId]
            return next
          })
        } else {
          setKeyUpdates((previous) => ({
            ...previous,
            [engineId]: { keyRef: target, value },
          }))
        }
      }
      beginEdit()
    },
    [beginEdit, draft],
  )

  const clearKey = React.useCallback(
    (engineId: string, defaultKeyRef?: string) => {
      const savedKeyRef = saved?.engineConfigs[engineId]?.keyRef as
        string | undefined
      const currentKeyRef = draft?.engineConfigs[engineId]?.keyRef as
        string | undefined
      const target = savedKeyRef || currentKeyRef || defaultKeyRef

      setDraft((current) => {
        if (current === null) return current
        return {
          ...current,
          engineConfigs: {
            ...current.engineConfigs,
            [engineId]: {
              ...(current.engineConfigs[engineId] ?? {}),
              keyRef: savedKeyRef,
            },
          },
        }
      })
      setKeyInputs((previous) => ({ ...previous, [engineId]: '' }))
      if (target) {
        setKeyUpdates((previous) => ({
          ...previous,
          [engineId]: { keyRef: target, value: '' },
        }))
      }
      beginEdit()
    },
    [beginEdit, draft, saved],
  )

  const undoClearKey = React.useCallback(
    (engineId: string) => {
      setKeyUpdates((previous) => {
        const next = { ...previous }
        delete next[engineId]
        return next
      })
      beginEdit()
    },
    [beginEdit],
  )

  const clearedEngineIds = React.useMemo(
    () =>
      Object.entries(keyUpdates)
        .filter(([, update]) => update.value === '')
        .map(([id]) => id),
    [keyUpdates],
  )

  const dirty = React.useMemo(() => {
    if (draft === null || saved === null) return false
    if (draft.defaultTimeout !== saved.defaultTimeout) return true
    if (draft.enginesOrder.join(' ') !== saved.enginesOrder.join(' ')) return true
    const ids = new Set([
      ...Object.keys(draft.engineConfigs),
      ...Object.keys(saved.engineConfigs),
    ])
    for (const id of ids) {
      if (sliceDiffers(draft.engineConfigs[id], saved.engineConfigs[id]))
        return true
    }
    for (const update of Object.values(keyUpdates)) {
      if (update.value !== '') return true
    }
    return false
  }, [draft, keyUpdates, saved])

  const hasPendingChanges = dirty || clearedEngineIds.length > 0

  const discard = React.useCallback(() => {
    if (saved === null) return
    setDraft(saved)
    setKeyInputs({})
    setKeyUpdates({})
    setSaveError(null)
  }, [saved])

  const clearSaveError = React.useCallback(() => {
    setSaveError(null)
  }, [])

  const save = React.useCallback(async (): Promise<SaveResult> => {
    if (draft === null) return { ok: false, clearedCount: 0 }
    const clearedCount = clearedEngineIds.length
    try {
      setSaving(true)
      setSaveError(null)
      await saveConfig({
        defaultTimeout: draft.defaultTimeout,
        enginesOrder: draft.enginesOrder,
        engineConfigs: draft.engineConfigs,
        keyUpdates: Object.keys(keyUpdates).length > 0 ? keyUpdates : undefined,
      })
      setSaved(draft)
      setKeyUpdates({})
      setKeyInputs({})
      const refreshed = await fetchConfig()
      setDefinitions(refreshed.definitions)
      setSelectedSearchProvider(refreshed.selectedSearchProvider)
      return { ok: true, clearedCount }
    } catch (caught) {
      setSaveError(describeApiError(caught, tRef.current))
      return { ok: false, clearedCount: 0 }
    } finally {
      setSaving(false)
    }
  }, [clearedEngineIds.length, draft, keyUpdates])

  const refresh = React.useCallback(async (): Promise<RefreshResult> => {
    const mode: 'full' | 'statusOnly' = hasPendingChanges
      ? 'statusOnly'
      : 'full'
    try {
      setRefreshing(true)
      const data = await fetchConfig()
      setDefinitions(data.definitions)
      setSelectedSearchProvider(data.selectedSearchProvider)
      if (mode === 'full') {
        reset(data.config)
      }
      return { ok: true, mode }
    } catch (caught) {
      return {
        ok: false,
        mode,
        error: describeApiError(caught, tRef.current),
      }
    } finally {
      setRefreshing(false)
    }
  }, [hasPendingChanges, reset])

  return {
    draft,
    saved,
    definitions,
    selectedSearchProvider,
    loading,
    refreshing,
    saving,
    loadError,
    saveError,
    keyUpdates,
    keyInputs,
    clearedEngineIds,
    dirty,
    hasPendingChanges,
    reorder,
    setEnabled,
    setEngineConfig,
    setKeyInput,
    setKeyRef,
    clearKey,
    undoClearKey,
    setDefaultTimeout,
    clearSaveError,
    discard,
    save,
    reload,
    refresh,
  }
}
