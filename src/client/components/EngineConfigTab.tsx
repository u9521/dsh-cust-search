import {
  Fragment,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
} from 'react'
import type { EngineDefinition } from '../../types.ts'
import { useEngineDragDrop } from '../hooks/useEngineDragDrop.ts'
import { useI18n } from '../i18n.ts'
import type { ConfigDraft } from '../settings/useConfigDraft.ts'
import { Badge, StateDot } from '../ui/Badge.tsx'
import { Banner } from '../ui/Banner.tsx'
import { Button } from '../ui/Button.tsx'
import { ChangeBar } from '../ui/ChangeBar.tsx'
import { EmptyState } from '../ui/EmptyState.tsx'
import { IconGripVertical, IconSliders } from '../ui/Icons.tsx'
import { EngineRow, getEngineTypeBadge } from './EngineRow.tsx'

export interface EngineConfigTabProps {
  draft: ConfigDraft
  localeTag: string
  onRequestSave: () => void
}

function formatNameList(names: string[], localeTag: string): string {
  if (names.length <= 1) return names[0] ?? ''
  if (typeof Intl !== 'undefined' && typeof Intl.ListFormat === 'function') {
    try {
      return new Intl.ListFormat(localeTag, {
        style: 'long',
        type: 'conjunction',
      }).format(names)
    } catch {
      // fall through
    }
  }
  return names.join(', ')
}

export function EngineConfigTab({
  draft,
  localeTag,
  onRequestSave,
}: EngineConfigTabProps) {
  const { t } = useI18n()
  const timeoutInputId = useId()
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set())

  const config = draft.draft
  const currentDefaultTimeout = config?.defaultTimeout
  const [globalTimeoutText, setGlobalTimeoutText] = useState<string>(
    currentDefaultTimeout !== undefined ? String(currentDefaultTimeout) : '',
  )
  const [globalTimeoutInvalid, setGlobalTimeoutInvalid] =
    useState<boolean>(false)

  useEffect(() => {
    if (currentDefaultTimeout === undefined) return
    setGlobalTimeoutText(String(currentDefaultTimeout))
    setGlobalTimeoutInvalid(false)
  }, [currentDefaultTimeout])

  const defMap = useMemo(() => {
    const map = new Map<string, EngineDefinition>()
    for (const def of draft.definitions) map.set(def.id, def)
    return map
  }, [draft.definitions])

  const enabledIds = useMemo(() => {
    if (!config) return []
    return config.enginesOrder.filter((id) => defMap.has(id))
  }, [config, defMap])

  const disabledIds = useMemo(() => {
    const enabledSet = new Set(enabledIds)
    return draft.definitions
      .map((def) => def.id)
      .filter((id) => !enabledSet.has(id))
  }, [draft.definitions, enabledIds])

  const toggleExpand = useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const collapseOne = useCallback((id: string) => {
    setExpandedIds((prev) => {
      if (!prev.has(id)) return prev
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }, [])

  const drag = useEngineDragDrop({
    enabledIds,
    onReorder: draft.reorder,
    onDragStart: collapseOne,
  })

  const moveByOffset = useCallback(
    (id: string, delta: -1 | 1) => {
      const idx = enabledIds.indexOf(id)
      if (idx === -1) return
      const target = idx + delta
      if (target < 0 || target >= enabledIds.length) return
      const next = [...enabledIds]
      const [moved] = next.splice(idx, 1)
      if (moved === undefined) return
      next.splice(target, 0, moved)
      draft.reorder(next)
    },
    [draft, enabledIds],
  )

  if (!config) return null

  const handleGlobalTimeoutChange = (raw: string) => {
    setGlobalTimeoutText(raw)
    const trimmed = raw.trim()
    if (trimmed === '') {
      setGlobalTimeoutInvalid(true)
      return
    }
    const num = Number(trimmed)
    if (Number.isInteger(num) && num > 0) {
      setGlobalTimeoutInvalid(false)
      draft.setDefaultTimeout(num)
    } else {
      setGlobalTimeoutInvalid(true)
    }
  }

  const handleGlobalTimeoutBlur = () => {
    const trimmed = globalTimeoutText.trim()
    const num = Number(trimmed)
    if (trimmed !== '' && Number.isInteger(num) && num > 0) {
      setGlobalTimeoutText(String(num))
      setGlobalTimeoutInvalid(false)
      if (num !== config.defaultTimeout) draft.setDefaultTimeout(num)
    } else {
      setGlobalTimeoutText(String(config.defaultTimeout))
      setGlobalTimeoutInvalid(false)
    }
  }

  const clearedNames = formatNameList(
    draft.clearedEngineIds.map((id) => t(`engines.${id}.name`)),
    localeTag,
  )

  const changeSummary =
    draft.clearedEngineIds.length > 0
      ? draft.dirty
        ? t('config.unsavedWithClearedAndOther', { names: clearedNames })
        : t('config.unsavedWithClearedOnly', { names: clearedNames })
      : t('config.unsavedChanges')

  const draggedDef = drag.draggedId ? defMap.get(drag.draggedId) : undefined
  const draggedIndex = drag.draggedId ? enabledIds.indexOf(drag.draggedId) : -1
  const otherEnabledIds = drag.draggedId
    ? enabledIds.filter((id) => id !== drag.draggedId)
    : enabledIds

  return (
    <div className="dsh-cs-panel">
      <ChangeBar
        visible={draft.hasPendingChanges}
        regionLabel={t('config.changeBarLabel')}
        summaryText={changeSummary}
        hasWarning={draft.clearedEngineIds.length > 0}
        actions={
          <>
            <Button
              variant="ghost"
              size="sm"
              disabled={draft.saving}
              onClick={draft.discard}
            >
              {t('config.discard')}
            </Button>
            <Button
              variant="primary"
              size="sm"
              disabled={draft.saving || globalTimeoutInvalid}
              aria-busy={draft.saving || undefined}
              onClick={onRequestSave}
            >
              {draft.saving ? t('config.saving') : t('config.save')}
            </Button>
          </>
        }
      />

      {draft.saveError ? (
        <Banner
          variant="error"
          title={t('config.saveFailedTitle')}
          description={draft.saveError}
          actions={
            <>
              <Button variant="secondary" size="sm" onClick={onRequestSave}>
                {t('page.retry')}
              </Button>
              <Button variant="ghost" size="sm" onClick={draft.clearSaveError}>
                {t('page.close')}
              </Button>
            </>
          }
        />
      ) : null}

      <section
        className="dsh-cs-section"
        aria-label={t('config.enabledListTitle')}
      >
        <div className="dsh-cs-toolbar">
          <div className="dsh-cs-toolbar-heading">
            <h2 className="dsh-cs-section-title">
              {t('config.enabledListTitle')}
            </h2>
            <p className="dsh-cs-section-desc">{t('config.enabledListDesc')}</p>
          </div>

          <div className="dsh-cs-timeout-control">
            <div className="dsh-cs-timeout-inline">
              <label htmlFor={timeoutInputId}>
                {t('config.defaultTimeoutLabel')}
              </label>
              <input
                id={timeoutInputId}
                type="number"
                min={1}
                step={500}
                aria-label={t('config.defaultTimeoutAria')}
                aria-invalid={globalTimeoutInvalid || undefined}
                className={
                  globalTimeoutInvalid
                    ? 'dsh-cs-input dsh-cs-input--sm dsh-cs-timeout-input dsh-cs-input--invalid'
                    : 'dsh-cs-input dsh-cs-input--sm dsh-cs-timeout-input'
                }
                value={globalTimeoutText}
                onChange={(ev) => handleGlobalTimeoutChange(ev.target.value)}
                onBlur={handleGlobalTimeoutBlur}
              />
              <span className="dsh-cs-unit">ms</span>
            </div>
            {globalTimeoutInvalid ? (
              <p className="dsh-cs-field-error">
                {t('config.defaultTimeoutInvalid')}
              </p>
            ) : null}
          </div>
        </div>

        {enabledIds.length === 0 ? (
          <EmptyState
            icon={<IconSliders size={16} />}
            title={t('config.emptyChainTitle')}
            description={t('config.emptyChainDesc')}
          />
        ) : (
          <div className="dsh-cs-list-shell">
            <div className="dsh-cs-list-header">
              <span>{t('config.colOrder')}</span>
              <span>{t('config.colEngine')}</span>
              <span className="dsh-cs-col-end">{t('config.colActions')}</span>
            </div>

            <div className="dsh-cs-list-body" ref={drag.containerRef}>
              {otherEnabledIds.map((id, slotIdx) => {
                const def = defMap.get(id)
                if (!def) return null
                const showPlaceholderBefore =
                  drag.dragActive &&
                  drag.targetIndex === slotIdx &&
                  draggedDef !== undefined
                return (
                  <Fragment key={id}>
                    {showPlaceholderBefore ? (
                      <div
                        className="dsh-cs-drop-placeholder dsh-cs-list-item"
                        style={{ height: `${drag.rowHeight}px` }}
                      >
                        <IconGripVertical size={14} />
                        <span>
                          {t('config.movingEngine', {
                            name: t(`engines.${draggedDef.id}.name`),
                          })}
                        </span>
                      </div>
                    ) : null}
                    <EngineRow
                      engineDef={def}
                      engineConfig={config.engineConfigs[id] ?? {}}
                      enabled
                      index={enabledIds.indexOf(id)}
                      totalEnabled={enabledIds.length}
                      expanded={expandedIds.has(id)}
                      defaultTimeout={config.defaultTimeout}
                      draft={draft}
                      onToggleExpand={toggleExpand}
                      onMoveUp={(engineId) => moveByOffset(engineId, -1)}
                      onMoveDown={(engineId) => moveByOffset(engineId, 1)}
                      onDragHandlePointerDown={drag.handlePointerDown}
                    />
                  </Fragment>
                )
              })}

              {drag.dragActive &&
              draggedDef !== undefined &&
              drag.targetIndex === otherEnabledIds.length ? (
                <div
                  className="dsh-cs-drop-placeholder dsh-cs-list-item"
                  style={{ height: `${drag.rowHeight}px` }}
                >
                  <IconGripVertical size={14} />
                  <span>
                    {t('config.movingEngine', {
                      name: t(`engines.${draggedDef.id}.name`),
                    })}
                  </span>
                </div>
              ) : null}

              {drag.dragActive && draggedDef !== undefined ? (
                <EngineRow
                  engineDef={draggedDef}
                  engineConfig={config.engineConfigs[draggedDef.id] ?? {}}
                  enabled
                  index={Math.max(0, draggedIndex)}
                  totalEnabled={enabledIds.length}
                  expanded={false}
                  isDraggingSource
                  defaultTimeout={config.defaultTimeout}
                  draft={draft}
                  onToggleExpand={toggleExpand}
                />
              ) : null}
            </div>
          </div>
        )}
      </section>

      {drag.dragActive && draggedDef !== undefined ? (
        <div
          ref={drag.floatingRef}
          className="dsh-cs-drag-floating"
          aria-hidden="true"
          style={{
            width: `${drag.rowWidth}px`,
            height: `${drag.rowHeight}px`,
            transform: drag.initialTransform,
          }}
        >
          <span className="dsh-cs-order-cell">
            <IconGripVertical size={16} />
            <span className="dsh-cs-order-num">#{draggedIndex + 1}</span>
          </span>
          <div className="dsh-cs-row-main">
            <div className="dsh-cs-row-title-line">
              <span className="dsh-cs-row-title">
                {t(`engines.${draggedDef.id}.name`)}
              </span>
              <Badge variant={getEngineTypeBadge(draggedDef.type, t).variant}>
                {getEngineTypeBadge(draggedDef.type, t).label}
              </Badge>
            </div>
            <div className="dsh-cs-row-meta">
              <span className="dsh-cs-meta-key dsh-cs-meta-key--active">
                <StateDot variant="active" />
                <span>{t('config.dropHere')}</span>
              </span>
              <span className="dsh-cs-meta-sep" aria-hidden="true">
                ·
              </span>
              <span className="dsh-cs-meta-timeout">
                {config.engineConfigs[draggedDef.id]?.timeout !== undefined
                  ? t('config.timeoutCustom', {
                      ms: config.engineConfigs[draggedDef.id]?.timeout,
                    })
                  : t('config.timeoutInherit', { ms: config.defaultTimeout })}
              </span>
            </div>
          </div>
          <span />
        </div>
      ) : null}

      {disabledIds.length > 0 ? (
        <section
          className="dsh-cs-section"
          aria-label={t('config.disabledListTitle')}
        >
          <div className="dsh-cs-section-head">
            <h3 className="dsh-cs-section-title">
              {t('config.disabledListTitle')}
            </h3>
            <p className="dsh-cs-section-desc">
              {t('config.disabledListDesc')}
            </p>
          </div>

          <div className="dsh-cs-list-shell">
            <div className="dsh-cs-list-header dsh-cs-list-header--disabled">
              <span>{t('config.colEngine')}</span>
              <span className="dsh-cs-col-end">{t('config.colActions')}</span>
            </div>

            <div className="dsh-cs-list-body">
              {disabledIds.map((id) => {
                const def = defMap.get(id)
                if (!def) return null
                return (
                  <EngineRow
                    key={id}
                    engineDef={def}
                    engineConfig={config.engineConfigs[id] ?? {}}
                    enabled={false}
                    expanded={expandedIds.has(id)}
                    defaultTimeout={config.defaultTimeout}
                    draft={draft}
                    onToggleExpand={toggleExpand}
                  />
                )
              })}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  )
}
