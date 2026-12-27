import * as React from 'react'
import type { EngineSpecificConfig, WebSearchResult } from '../../types.ts'
import { testEngine } from '../api.ts'
import type { EngineTestFailure } from '../api.ts'
import { useI18n } from '../i18n.ts'

function describeFailure(
  failure: EngineTestFailure,
  t: (key: string) => string,
): string {
  switch (failure.kind) {
    case 'auth':
      return t(failure.messageKey)
    case 'timeout':
      return t('test.timeout')
    case 'cancelled':
      return ''
    case 'host':
      return failure.message
  }
}

export interface EngineTestStatus {
  state: 'idle' | 'loading' | 'success' | 'empty' | 'error'
  durationMs?: number
  result?: WebSearchResult
  error?: string
}

export interface UseEngineTestingOptions {
  enabledEngineIds: string[]
  engineConfigs: Record<string, EngineSpecificConfig>
  keyInputs: Record<string, string>
}

export interface EngineTestSummary {
  total: number
  success: number
  empty: number
  failed: number
  running: number
}

export interface UseEngineTestingReturn {
  query: string
  setQuery: React.Dispatch<React.SetStateAction<string>>
  isSearching: boolean
  isAnyRunning: boolean
  hasSearched: boolean
  engineStates: Record<string, EngineTestStatus>
  summary: EngineTestSummary
  handleSearchAll: (onStart?: () => void) => Promise<void>
  handleRetrySingle: (engineId: string, onBeforeRetry?: () => void) => void
  cancelAll: () => void
}

export function useEngineTesting({
  enabledEngineIds,
  engineConfigs,
  keyInputs,
}: UseEngineTestingOptions): UseEngineTestingReturn {
  const { t } = useI18n()
  const [query, setQuery] = React.useState<string>('')
  const [isSearching, setIsSearching] = React.useState<boolean>(false)
  const [engineStates, setEngineStates] = React.useState<
    Record<string, EngineTestStatus>
  >({})
  const [hasSearched, setHasSearched] = React.useState<boolean>(false)

  const batchControllerRef = React.useRef<AbortController | null>(null)
  const singleControllersRef = React.useRef<Map<string, AbortController>>(
    new Map(),
  )

  const abortAll = React.useCallback(() => {
    if (batchControllerRef.current) {
      batchControllerRef.current.abort()
      batchControllerRef.current = null
    }
    for (const ctrl of singleControllersRef.current.values()) {
      ctrl.abort()
    }
    singleControllersRef.current.clear()
  }, [])

  React.useEffect(() => {
    return () => {
      abortAll()
    }
  }, [abortAll])

  const runTestForEngine = React.useCallback(
    async (
      engineId: string,
      searchQuery: string,
      signal: AbortSignal,
    ): Promise<void> => {
      setEngineStates((prev) => ({
        ...prev,
        [engineId]: { state: 'loading' },
      }))

      const outcome = await testEngine(
        {
          engineId,
          query: searchQuery,
          maxResults: 5,
          engineConfig: engineConfigs[engineId],
          tempApiKey:
            keyInputs[engineId] !== undefined ? keyInputs[engineId] : undefined,
        },
        signal,
      )

      if (outcome.failure?.kind === 'cancelled' || signal.aborted) {
        setEngineStates((prev) => {
          const cur = prev[engineId]
          if (cur?.state !== 'loading') return prev
          return { ...prev, [engineId]: { state: 'idle' } }
        })
        return
      }

      if (outcome.ok && outcome.result) {
        const count = outcome.result.sources?.length ?? 0
        setEngineStates((prev) => ({
          ...prev,
          [engineId]: {
            state: count > 0 ? 'success' : 'empty',
            durationMs: outcome.durationMs,
            result: outcome.result,
          },
        }))
        return
      }

      setEngineStates((prev) => ({
        ...prev,
        [engineId]: {
          state: 'error',
          durationMs: outcome.durationMs,
          error: outcome.failure
            ? describeFailure(outcome.failure, t)
            : t('test.unknownError'),
        },
      }))
    },
    [engineConfigs, keyInputs, t],
  )

  const handleSearchAll = React.useCallback(
    async (onStart?: () => void) => {
      const trimmed = query.trim()
      if (!trimmed || enabledEngineIds.length === 0 || isSearching) return

      abortAll()
      const ctrl = new AbortController()
      batchControllerRef.current = ctrl

      setIsSearching(true)
      setHasSearched(true)
      onStart?.()

      const initialStatus: Record<string, EngineTestStatus> = {}
      for (const id of enabledEngineIds) {
        initialStatus[id] = { state: 'loading' }
      }
      setEngineStates(initialStatus)

      try {
        await Promise.allSettled(
          enabledEngineIds.map((id) =>
            runTestForEngine(id, trimmed, ctrl.signal),
          ),
        )
      } finally {
        if (batchControllerRef.current === ctrl) {
          batchControllerRef.current = null
        }
        setIsSearching(false)
      }
    },
    [abortAll, enabledEngineIds, isSearching, query, runTestForEngine],
  )

  const handleRetrySingle = React.useCallback(
    (engineId: string, onBeforeRetry?: () => void) => {
      const trimmed = query.trim()
      if (!trimmed) return
      const existing = singleControllersRef.current.get(engineId)
      if (existing) existing.abort()

      const ctrl = new AbortController()
      singleControllersRef.current.set(engineId, ctrl)
      onBeforeRetry?.()
      setHasSearched(true)

      void runTestForEngine(engineId, trimmed, ctrl.signal).finally(() => {
        if (singleControllersRef.current.get(engineId) === ctrl) {
          singleControllersRef.current.delete(engineId)
        }
      })
    },
    [query, runTestForEngine],
  )

  const cancelAll = React.useCallback(() => {
    abortAll()
    setIsSearching(false)
    setEngineStates((prev) => {
      const next: Record<string, EngineTestStatus> = { ...prev }
      let changed = false
      for (const [id, st] of Object.entries(prev)) {
        if (st.state === 'loading') {
          next[id] = { state: 'idle' }
          changed = true
        }
      }
      return changed ? next : prev
    })
  }, [abortAll])

  const summary = React.useMemo<EngineTestSummary>(() => {
    const total = enabledEngineIds.length
    let success = 0
    let empty = 0
    let failed = 0
    let running = 0
    for (const id of enabledEngineIds) {
      const st = engineStates[id]
      if (st?.state === 'success') success++
      else if (st?.state === 'empty') empty++
      else if (st?.state === 'error') failed++
      else if (st?.state === 'loading') running++
    }
    return { total, success, empty, failed, running }
  }, [enabledEngineIds, engineStates])

  return {
    query,
    setQuery,
    isSearching,
    isAnyRunning: isSearching || summary.running > 0,
    hasSearched,
    engineStates,
    summary,
    handleSearchAll,
    handleRetrySingle,
    cancelAll,
  }
}
