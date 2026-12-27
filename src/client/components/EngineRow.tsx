import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react'
import type { EngineDefinition, EngineSpecificConfig } from '../../types.ts'
import { useI18n } from '../i18n.ts'
import type { ConfigDraft } from '../settings/useConfigDraft.ts'
import {
  Badge,
  StateDot,
  type BadgeVariant,
  type StateDotVariant,
} from '../ui/Badge.tsx'
import { Button } from '../ui/Button.tsx'
import { IconButton } from '../ui/IconButton.tsx'
import {
  IconArrowDown,
  IconArrowUp,
  IconChevronDown,
  IconChevronUp,
  IconGripVertical,
  IconTrash,
  IconUndo,
} from '../ui/Icons.tsx'
import { Switch } from '../ui/Switch.tsx'

export const BING_MARKETS = [
  'zh-CN',
  'zh-TW',
  'en-US',
  'en-GB',
  'ja-JP',
  'ru-RU',
  'de-DE',
  'fr-FR',
] as const

export function getEngineTypeBadge(
  type: EngineDefinition['type'],
  t: (key: string) => string,
): { variant: BadgeVariant; label: string } {
  switch (type) {
    case 'bridge':
      return { variant: 'info', label: t('badge.bridge') }
    case 'keyed':
      return { variant: 'neutral', label: t('badge.keyed') }
    case 'free':
    default:
      return { variant: 'outline', label: t('badge.free') }
  }
}

export interface EngineRowProps {
  engineDef: EngineDefinition
  engineConfig: EngineSpecificConfig
  enabled: boolean
  index?: number
  totalEnabled?: number
  expanded: boolean
  isDraggingSource?: boolean
  defaultTimeout: number
  draft: ConfigDraft
  onToggleExpand: (id: string) => void
  onMoveUp?: (id: string) => void
  onMoveDown?: (id: string) => void
  onDragHandlePointerDown?: (ev: PointerEvent, id: string) => void
}

function shouldIgnoreRowClick(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false
  if (
    target.closest('button, input, select, textarea, a, label, [role="switch"]')
  ) {
    return true
  }
  const selection = window.getSelection?.()
  if (selection && selection.toString().trim().length > 0) return true
  return false
}

export function EngineRow({
  engineDef,
  engineConfig,
  enabled,
  index = 0,
  totalEnabled = 0,
  expanded,
  isDraggingSource = false,
  defaultTimeout,
  draft,
  onToggleExpand,
  onMoveUp,
  onMoveDown,
  onDragHandlePointerDown,
}: EngineRowProps) {
  const { t } = useI18n()
  const baseId = useId()
  const drawerId = `${baseId}-drawer`
  const timeoutId = `${baseId}-timeout`
  const keyRefId = `${baseId}-keyref`
  const apiKeyId = `${baseId}-apikey`
  const marketId = `${baseId}-market`
  const searxngId = `${baseId}-searxng`

  const displayName = t(`engines.${engineDef.id}.name`)
  const typeBadge = getEngineTypeBadge(engineDef.type, t)
  const isMarkedForClear = draft.clearedEngineIds.includes(engineDef.id)
  const apiKeyInput = draft.keyInputs[engineDef.id] ?? ''
  const hasDraftKey = !isMarkedForClear && apiKeyInput.trim().length > 0

  const [timeoutText, setTimeoutText] = useState<string>(
    engineConfig.timeout !== undefined ? String(engineConfig.timeout) : '',
  )
  const [timeoutInvalid, setTimeoutInvalid] = useState<boolean>(false)
  const savedInstancesText = Array.isArray(engineConfig.instances)
    ? engineConfig.instances.join(', ')
    : ''
  const [searxngText, setSearxngText] = useState<string>(savedInstancesText)
  const searxngTextRef = useRef(searxngText)
  searxngTextRef.current = searxngText

  useEffect(() => {
    setTimeoutText(
      engineConfig.timeout !== undefined ? String(engineConfig.timeout) : '',
    )
    setTimeoutInvalid(false)
  }, [engineConfig.timeout])

  useEffect(() => {
    const parsedLocal = searxngTextRef.current
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const savedArr = savedInstancesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const same =
      parsedLocal.length === savedArr.length &&
      parsedLocal.every((item, i) => item === savedArr[i])
    if (!same) {
      setSearxngText(savedInstancesText)
    }
  }, [savedInstancesText])

  const keyState: { dot: StateDotVariant; label: string; muted: boolean } =
    engineDef.type === 'bridge'
      ? { dot: 'neutral', label: t('config.keyBridgeHint'), muted: true }
      : engineDef.type === 'free'
        ? { dot: 'neutral', label: t('config.keyNotApplicable'), muted: true }
        : isMarkedForClear
          ? { dot: 'danger', label: t('config.keyMarkedClear'), muted: false }
          : hasDraftKey
            ? { dot: 'warn', label: t('config.keyDraftSet'), muted: false }
            : engineDef.hasKey
              ? engineDef.keySource === 'credentials'
                ? {
                    dot: 'success',
                    label: t('config.keyConfigured'),
                    muted: false,
                  }
                : { dot: 'active', label: t('config.keyEnv'), muted: false }
              : { dot: 'neutral', label: t('config.keyMissing'), muted: true }

  const timeoutDisplay =
    engineConfig.timeout !== undefined
      ? t('config.timeoutCustom', { ms: engineConfig.timeout })
      : t('config.timeoutInherit', { ms: defaultTimeout })

  const handleRowClick = (ev: MouseEvent<HTMLDivElement>) => {
    if (shouldIgnoreRowClick(ev.target)) return
    onToggleExpand(engineDef.id)
  }

  const handleTimeoutChange = (raw: string) => {
    setTimeoutText(raw)
    const trimmed = raw.trim()
    if (trimmed === '') {
      setTimeoutInvalid(false)
      draft.setEngineConfig(engineDef.id, { timeout: undefined })
      return
    }
    const num = Number(trimmed)
    if (Number.isInteger(num) && num > 0) {
      setTimeoutInvalid(false)
      draft.setEngineConfig(engineDef.id, { timeout: num })
    } else {
      setTimeoutInvalid(true)
    }
  }

  const handleTimeoutBlur = () => {
    const trimmed = timeoutText.trim()
    if (trimmed === '') {
      setTimeoutInvalid(false)
      return
    }
    const num = Number(trimmed)
    if (Number.isInteger(num) && num > 0) {
      setTimeoutText(String(num))
      setTimeoutInvalid(false)
      if (engineConfig.timeout !== num) {
        draft.setEngineConfig(engineDef.id, { timeout: num })
      }
    } else {
      setTimeoutInvalid(true)
    }
  }

  const handleSearxngChange = (raw: string) => {
    setSearxngText(raw)
    const arr = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    draft.setEngineConfig(engineDef.id, { instances: arr })
  }

  const rowClasses = [
    'dsh-cs-list-row',
    !enabled ? 'dsh-cs-list-row--disabled' : undefined,
    isDraggingSource ? 'dsh-cs-list-row--dragging-source' : undefined,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className="dsh-cs-list-item"
      data-engine-id={engineDef.id}
      data-enabled={enabled ? 'true' : 'false'}
    >
      <div className={rowClasses} onClick={handleRowClick}>
        {enabled ? (
          <div className="dsh-cs-order-cell">
            <button
              type="button"
              className="dsh-cs-drag-handle"
              aria-label={t('config.dragHandle', { name: displayName })}
              title={t('config.dragHandle', { name: displayName })}
              onPointerDown={(ev) =>
                onDragHandlePointerDown?.(ev, engineDef.id)
              }
            >
              <IconGripVertical size={16} />
            </button>
            <span className="dsh-cs-order-num">#{index + 1}</span>
          </div>
        ) : null}

        <div className="dsh-cs-row-main">
          <div className="dsh-cs-row-title-line">
            <span
              className={
                enabled
                  ? 'dsh-cs-row-title'
                  : 'dsh-cs-row-title dsh-cs-row-title--muted'
              }
            >
              {displayName}
            </span>
            <Badge variant={typeBadge.variant}>{typeBadge.label}</Badge>
          </div>
          <div className="dsh-cs-row-meta">
            <span
              className={
                keyState.muted
                  ? 'dsh-cs-meta-key'
                  : 'dsh-cs-meta-key dsh-cs-meta-key--active'
              }
            >
              <StateDot variant={keyState.dot} />
              <span>{keyState.label}</span>
            </span>
            <span className="dsh-cs-meta-sep" aria-hidden="true">
              ·
            </span>
            <span
              className={
                engineConfig.timeout !== undefined
                  ? 'dsh-cs-meta-timeout dsh-cs-meta-timeout--custom'
                  : 'dsh-cs-meta-timeout'
              }
            >
              {timeoutDisplay}
            </span>
          </div>
        </div>

        <div className="dsh-cs-row-actions">
          {enabled ? (
            <div className="dsh-cs-move-group">
              <IconButton
                className="dsh-cs-icon-btn--xs"
                aria-label={t('config.moveUp', { name: displayName })}
                title={t('config.moveUp', { name: displayName })}
                disabled={index <= 0}
                onClick={() => onMoveUp?.(engineDef.id)}
                icon={<IconArrowUp size={13} />}
              />
              <IconButton
                className="dsh-cs-icon-btn--xs"
                aria-label={t('config.moveDown', { name: displayName })}
                title={t('config.moveDown', { name: displayName })}
                disabled={index >= totalEnabled - 1}
                onClick={() => onMoveDown?.(engineDef.id)}
                icon={<IconArrowDown size={13} />}
              />
            </div>
          ) : null}
          <Switch
            checked={enabled}
            label={
              enabled
                ? t('config.toggleDisable', { name: displayName })
                : t('config.toggleEnable', { name: displayName })
            }
            onChange={(next) => draft.setEnabled(engineDef.id, next)}
          />
          <IconButton
            aria-label={expanded ? t('config.collapse') : t('config.configure')}
            title={expanded ? t('config.collapse') : t('config.configure')}
            aria-expanded={expanded}
            aria-controls={drawerId}
            onClick={() => onToggleExpand(engineDef.id)}
            icon={
              expanded ? (
                <IconChevronUp size={14} />
              ) : (
                <IconChevronDown size={14} />
              )
            }
          />
        </div>
      </div>

      {expanded && !isDraggingSource ? (
        <div
          id={drawerId}
          className={
            enabled ? 'dsh-cs-drawer' : 'dsh-cs-drawer dsh-cs-drawer--disabled'
          }
        >
          <p className="dsh-cs-drawer-desc">
            {t(`engines.${engineDef.id}.description`)}
          </p>

          <div className="dsh-cs-field-grid">
            <div className="dsh-cs-field">
              <label className="dsh-cs-field-label" htmlFor={timeoutId}>
                {t('config.detailTimeoutLabel')}
              </label>
              <input
                id={timeoutId}
                type="number"
                min={1}
                step={100}
                className={
                  timeoutInvalid
                    ? 'dsh-cs-input dsh-cs-input--sm dsh-cs-num dsh-cs-input--invalid'
                    : 'dsh-cs-input dsh-cs-input--sm dsh-cs-num'
                }
                placeholder={t('config.detailTimeoutPlaceholder', {
                  timeout: defaultTimeout,
                })}
                value={timeoutText}
                aria-invalid={timeoutInvalid || undefined}
                onChange={(ev) => handleTimeoutChange(ev.target.value)}
                onBlur={handleTimeoutBlur}
              />
              {timeoutInvalid ? (
                <p className="dsh-cs-field-error">
                  {t('config.detailTimeoutInvalid')}
                </p>
              ) : null}
            </div>

            {engineDef.id === 'bing' ? (
              <div className="dsh-cs-field">
                <label className="dsh-cs-field-label" htmlFor={marketId}>
                  {t('config.detailMarketLabel')}
                </label>
                <select
                  id={marketId}
                  className="dsh-cs-select"
                  value={(engineConfig.market as string | undefined) ?? 'zh-CN'}
                  onChange={(ev) =>
                    draft.setEngineConfig(engineDef.id, {
                      market: ev.target.value,
                    })
                  }
                >
                  {BING_MARKETS.map((code) => (
                    <option key={code} value={code}>
                      {t(`market.${code}`)}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            {engineDef.type === 'keyed' ? (
              <>
                <div className="dsh-cs-field">
                  <label className="dsh-cs-field-label" htmlFor={keyRefId}>
                    {t('config.detailKeyRefLabel')}
                  </label>
                  <input
                    id={keyRefId}
                    type="text"
                    className="dsh-cs-input dsh-cs-input--sm dsh-cs-mono"
                    placeholder={engineDef.defaultKeyRef ?? ''}
                    value={
                      (engineConfig.keyRef as string | undefined) ??
                      engineDef.defaultKeyRef ??
                      ''
                    }
                    onChange={(ev) =>
                      draft.setKeyRef(
                        engineDef.id,
                        ev.target.value,
                        engineDef.defaultKeyRef,
                      )
                    }
                  />
                </div>

                <div className="dsh-cs-field dsh-cs-field--full">
                  <div className="dsh-cs-field-head">
                    <label className="dsh-cs-field-label" htmlFor={apiKeyId}>
                      {t('config.detailApiKeyLabel')}
                    </label>
                    <span className="dsh-cs-key-status">
                      <StateDot variant={keyState.dot} />
                      <span>{keyState.label}</span>
                    </span>
                  </div>
                  <div className="dsh-cs-key-input-row">
                    <input
                      id={apiKeyId}
                      type="password"
                      className="dsh-cs-input dsh-cs-input--sm dsh-cs-mono"
                      disabled={isMarkedForClear}
                      placeholder={
                        isMarkedForClear
                          ? t('config.detailApiKeyPlaceholderClearing')
                          : engineDef.hasKey
                            ? t('config.detailApiKeyPlaceholderConfigured')
                            : t('config.detailApiKeyPlaceholderEmpty')
                      }
                      value={isMarkedForClear ? '' : apiKeyInput}
                      onChange={(ev) =>
                        draft.setKeyInput(
                          engineDef.id,
                          ev.target.value,
                          engineDef.defaultKeyRef,
                        )
                      }
                    />
                    <Button
                      variant={
                        isMarkedForClear ? 'secondary' : 'danger-outline'
                      }
                      size="sm"
                      icon={
                        isMarkedForClear ? (
                          <IconUndo size={14} />
                        ) : (
                          <IconTrash size={14} />
                        )
                      }
                      onClick={() =>
                        isMarkedForClear
                          ? draft.undoClearKey(engineDef.id)
                          : draft.clearKey(
                              engineDef.id,
                              engineDef.defaultKeyRef,
                            )
                      }
                    >
                      {isMarkedForClear
                        ? t('config.undoClearKey')
                        : t('config.clearKey')}
                    </Button>
                  </div>
                </div>
              </>
            ) : null}

            {engineDef.id === 'searxng' ? (
              <div className="dsh-cs-field dsh-cs-field--full">
                <label className="dsh-cs-field-label" htmlFor={searxngId}>
                  {t('config.detailSearxngLabel')}
                </label>
                <input
                  id={searxngId}
                  type="text"
                  className="dsh-cs-input dsh-cs-input--sm dsh-cs-mono"
                  placeholder={t('config.detailSearxngPlaceholder')}
                  value={searxngText}
                  onChange={(ev) => handleSearxngChange(ev.target.value)}
                />
                <p className="dsh-cs-field-hint">
                  {t('config.detailSearxngHint')}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}
