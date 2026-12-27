import { useEffect, useMemo, useRef, useState } from 'react'
import type { EngineDefinition } from '../../types.ts'
import { useEngineTesting } from '../hooks/useEngineTesting.ts'
import { useI18n } from '../i18n.ts'
import type { ConfigDraft } from '../settings/useConfigDraft.ts'
import { Badge, type BadgeVariant } from '../ui/Badge.tsx'
import { Banner } from '../ui/Banner.tsx'
import { Button } from '../ui/Button.tsx'
import { EmptyState } from '../ui/EmptyState.tsx'
import { IconButton } from '../ui/IconButton.tsx'
import {
  IconChevronDown,
  IconChevronUp,
  IconClose,
  IconRefresh,
  IconSearch,
  IconSliders,
} from '../ui/Icons.tsx'
import { SearchInput } from '../ui/SearchInput.tsx'
import { getEngineTypeBadge } from './EngineRow.tsx'
import { ResultSourceItem } from './ResultSourceItem.tsx'

export interface TestSearchTabProps {
  draft: ConfigDraft
  active: boolean
  onGoToConfig: () => void
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true
  return target.isContentEditable
}

export function TestSearchTab({
  draft,
  active,
  onGoToConfig,
}: TestSearchTabProps) {
  const { t } = useI18n()
  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const [expandedEngines, setExpandedEngines] = useState<Set<string>>(
    () => new Set(),
  )

  const defMap = useMemo(() => {
    const map = new Map<string, EngineDefinition>()
    for (const def of draft.definitions) map.set(def.id, def)
    return map
  }, [draft.definitions])

  const enabledEngineIds = useMemo(() => {
    if (!draft.draft) return []
    return draft.draft.enginesOrder.filter((id) => defMap.has(id))
  }, [defMap, draft.draft])

  const testing = useEngineTesting({
    enabledEngineIds,
    engineConfigs: draft.draft?.engineConfigs ?? {},
    keyInputs: draft.keyInputs,
  })

  useEffect(() => {
    if (!active) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) {
        return
      }
      if (isEditableElement(event.target)) return
      event.preventDefault()
      searchInputRef.current?.focus()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [active])

  const toggleEngine = (id: string) => {
    setExpandedEngines((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const expandAll = () => setExpandedEngines(new Set(enabledEngineIds))
  const collapseAll = () => setExpandedEngines(new Set())

  const handleSubmit = () => {
    void testing.handleSearchAll(() => {
      setExpandedEngines(new Set(enabledEngineIds))
    })
  }

  if (enabledEngineIds.length === 0) {
    return (
      <div className="dsh-cs-panel">
        <EmptyState
          icon={<IconSliders size={16} />}
          title={t('test.noEnabledTitle')}
          description={t('test.noEnabledDesc')}
          action={
            <Button variant="primary" size="md" onClick={onGoToConfig}>
              {t('test.goToConfig')}
            </Button>
          }
        />
      </div>
    )
  }

  const hasResults =
    testing.hasSearched &&
    (testing.summary.success > 0 ||
      testing.summary.empty > 0 ||
      testing.summary.failed > 0)

  const allExpanded =
    enabledEngineIds.length > 0 &&
    enabledEngineIds.every((id) => expandedEngines.has(id))

  return (
    <div className="dsh-cs-panel">
      <div className="dsh-cs-section">
        <div className="dsh-cs-search-row">
          <SearchInput
            ref={searchInputRef}
            size="lg"
            placeholder={t('test.searchPlaceholder')}
            aria-label={t('test.searchPlaceholder')}
            clearLabel={t('test.searchClear')}
            value={testing.query}
            onChange={testing.setQuery}
            onSubmit={handleSubmit}
          />
          <div className="dsh-cs-search-actions">
            {testing.isAnyRunning ? (
              <Button
                variant="secondary"
                size="md"
                icon={<IconClose size={14} />}
                onClick={testing.cancelAll}
              >
                {t('test.cancelBtn')}
              </Button>
            ) : null}
            <Button
              variant="primary"
              size="md"
              disabled={!testing.query.trim() || testing.isSearching}
              icon={<IconSearch size={14} />}
              onClick={handleSubmit}
            >
              {t('test.searchBtn')}
            </Button>
          </div>
        </div>

        {draft.hasPendingChanges ? (
          <p className="dsh-cs-field-hint">{t('test.draftHint')}</p>
        ) : null}
      </div>

      {!testing.hasSearched ? (
        <EmptyState
          icon={<IconSearch size={16} />}
          title={t('test.idleTitle')}
          description={t('test.idleDesc')}
          extra={
            <div className="dsh-cs-engine-pills">
              {enabledEngineIds.map((id, idx) => (
                <Badge key={id} variant="neutral">
                  <span className="dsh-cs-num">#{idx + 1}</span>
                  <span>{t(`engines.${id}.name`)}</span>
                </Badge>
              ))}
            </div>
          }
        />
      ) : (
        <div className="dsh-cs-section">
          <div className="dsh-cs-test-meta">
            <span className="dsh-cs-test-summary">
              {t('test.summaryText', {
                total: testing.summary.total,
                success: testing.summary.success,
                empty: testing.summary.empty,
                failed: testing.summary.failed,
              })}
            </span>
            {hasResults ? (
              <div className="dsh-cs-test-bulk-actions">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={allExpanded ? collapseAll : expandAll}
                >
                  {allExpanded ? t('test.collapseAll') : t('test.expandAll')}
                </Button>
              </div>
            ) : null}
          </div>

          <div className="dsh-cs-list-shell">
            <div className="dsh-cs-list-header dsh-cs-list-header--test">
              <span>{t('test.colOrder')}</span>
              <span>{t('test.colEngine')}</span>
              <span className="dsh-cs-col-end">{t('test.colActions')}</span>
            </div>

            <div className="dsh-cs-list-body">
              {enabledEngineIds.map((engineId, idx) => {
                const def = defMap.get(engineId)
                if (!def) return null
                const st = testing.engineStates[engineId] ?? { state: 'idle' }
                const typeBadge = getEngineTypeBadge(def.type, t)
                const isExpanded = expandedEngines.has(engineId)
                const canExpand =
                  st.state === 'success' ||
                  st.state === 'empty' ||
                  st.state === 'error'

                let statusBadge: {
                  variant: BadgeVariant
                  label: string
                  dot?: 'active' | 'success' | 'warn' | 'danger'
                } = {
                  variant: 'neutral',
                  label: t('test.statusPending'),
                }
                if (st.state === 'loading') {
                  statusBadge = {
                    variant: 'info',
                    dot: 'active',
                    label: t('test.statusSearching'),
                  }
                } else if (st.state === 'success') {
                  statusBadge = {
                    variant: 'success',
                    dot: 'success',
                    label: t('test.statusSuccess', {
                      count: st.result?.sources?.length ?? 0,
                    }),
                  }
                } else if (st.state === 'empty') {
                  statusBadge = {
                    variant: 'warn',
                    dot: 'warn',
                    label: t('test.statusEmpty'),
                  }
                } else if (st.state === 'error') {
                  statusBadge = {
                    variant: 'danger',
                    dot: 'danger',
                    label: t('test.statusFailed'),
                  }
                }

                return (
                  <div key={engineId} className="dsh-cs-list-item">
                    <div
                      className="dsh-cs-list-row dsh-cs-list-row--test"
                      onClick={(ev) => {
                        if (!canExpand) return
                        const target = ev.target
                        if (
                          target instanceof Element &&
                          target.closest('button, a')
                        ) {
                          return
                        }
                        toggleEngine(engineId)
                      }}
                    >
                      <span className="dsh-cs-order-num">#{idx + 1}</span>
                      <div className="dsh-cs-row-main">
                        <div className="dsh-cs-row-title-line">
                          <span className="dsh-cs-row-title">
                            {t(`engines.${engineId}.name`)}
                          </span>
                          <Badge variant={typeBadge.variant}>
                            {typeBadge.label}
                          </Badge>
                        </div>
                        <div className="dsh-cs-row-meta">
                          <Badge
                            variant={statusBadge.variant}
                            dot={statusBadge.dot}
                          >
                            {statusBadge.label}
                          </Badge>
                          {st.durationMs !== undefined ? (
                            <span className="dsh-cs-meta-timeout">
                              {`${st.durationMs} ms`}
                            </span>
                          ) : null}
                        </div>
                      </div>
                      <div className="dsh-cs-row-actions">
                        <IconButton
                          aria-label={t('test.retry')}
                          title={t('test.retry')}
                          disabled={
                            !testing.query.trim() || st.state === 'loading'
                          }
                          icon={<IconRefresh size={14} />}
                          onClick={() =>
                            testing.handleRetrySingle(engineId, () => {
                              setExpandedEngines((prev) => {
                                const next = new Set(prev)
                                next.add(engineId)
                                return next
                              })
                            })
                          }
                        />
                        {canExpand ? (
                          <IconButton
                            aria-label={
                              isExpanded ? t('test.collapse') : t('test.expand')
                            }
                            title={
                              isExpanded ? t('test.collapse') : t('test.expand')
                            }
                            aria-expanded={isExpanded}
                            icon={
                              isExpanded ? (
                                <IconChevronUp size={14} />
                              ) : (
                                <IconChevronDown size={14} />
                              )
                            }
                            onClick={() => toggleEngine(engineId)}
                          />
                        ) : null}
                      </div>
                    </div>

                    {isExpanded && canExpand ? (
                      <div className="dsh-cs-drawer dsh-cs-drawer--test">
                        {st.state === 'error' ? (
                          <Banner
                            variant="error"
                            title={st.error || t('test.unknownError')}
                          />
                        ) : st.state === 'empty' ? (
                          <p className="dsh-cs-drawer-desc">
                            {t('test.noResults')}
                          </p>
                        ) : (
                          <ul className="dsh-cs-sources-list">
                            {(st.result?.sources ?? []).map((src, sIdx) => (
                              <ResultSourceItem
                                key={`${src.url}-${sIdx}`}
                                source={src}
                              />
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
