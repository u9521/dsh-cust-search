import { useCallback, useId, useState } from 'react'
import { useI18n } from '../i18n.ts'
import { useConfigDraft } from '../settings/useConfigDraft.ts'
import { Banner } from '../ui/Banner.tsx'
import { Button } from '../ui/Button.tsx'
import { ConfirmDialog } from '../ui/ConfirmDialog.tsx'
import { IconRefresh } from '../ui/Icons.tsx'
import {
  PortalProvider,
  type DocumentPortalFactory,
} from '../ui/PortalContext.tsx'
import { SkeletonList } from '../ui/Skeleton.tsx'
import { Tabs, type TabItem } from '../ui/Tabs.tsx'
import { EngineConfigTab } from './EngineConfigTab.tsx'
import { TestSearchTab } from './TestSearchTab.tsx'

export type SettingsTabId = 'config' | 'test'

export interface SettingsPageProps {
  useDocumentPortal?: DocumentPortalFactory
  notify?: (text: string, success?: boolean) => void
  localeTag?: string
}

const OWN_PROVIDER_ID = 'cust-search'

export function SettingsPage({
  useDocumentPortal,
  notify,
  localeTag,
}: SettingsPageProps) {
  const { t } = useI18n()
  const baseId = useId()
  const [activeTab, setActiveTab] = useState<SettingsTabId>('config')
  const [confirmClearOpen, setConfirmClearOpen] = useState<boolean>(false)

  const draft = useConfigDraft(t)

  const resolvedLocale =
    localeTag ??
    (typeof document !== 'undefined' ? document.documentElement.lang : '') ??
    'en'

  const tabs: readonly TabItem<SettingsTabId>[] = [
    { id: 'config', label: t('tabs.config') },
    { id: 'test', label: t('tabs.test') },
  ]

  const executeSave = useCallback(async () => {
    const result = await draft.save()
    setConfirmClearOpen(false)
    if (result.ok) {
      const msg =
        result.clearedCount > 0
          ? t('config.saveSuccessWithCleared', { count: result.clearedCount })
          : t('config.saveSuccess')
      notify?.(msg, true)
    }
  }, [draft, notify, t])

  const handleRequestSave = useCallback(() => {
    if (draft.clearedEngineIds.length > 0) {
      setConfirmClearOpen(true)
      return
    }
    void executeSave()
  }, [draft.clearedEngineIds.length, executeSave])

  const handleRefresh = useCallback(async () => {
    const result = await draft.refresh()
    if (!result.ok) {
      notify?.(
        t('page.refreshFailed', {
          error: result.error ?? t('test.unknownError'),
        }),
        false,
      )
      return
    }
    notify?.(
      result.mode === 'statusOnly'
        ? t('page.refreshStatusOnly')
        : t('page.refreshDone'),
      true,
    )
  }, [draft, notify, t])

  const enabledCount = draft.draft
    ? draft.draft.enginesOrder.filter((id) =>
        draft.definitions.some((def) => def.id === id),
      ).length
    : 0
  const totalCount = draft.definitions.length
  const providerOverride =
    draft.selectedSearchProvider !== undefined &&
    draft.selectedSearchProvider.trim() !== '' &&
    draft.selectedSearchProvider !== OWN_PROVIDER_ID
      ? draft.selectedSearchProvider
      : undefined

  return (
    <PortalProvider useDocumentPortal={useDocumentPortal}>
      <section className="dsh-cs-root" aria-label={t('page.regionLabel')}>
        <header className="dsh-cs-page-head">
          <div className="dsh-cs-summary-strip">
            <span className="dsh-cs-summary-item">
              <span>{t('page.summaryEnabled')}</span>
              <strong>
                {enabledCount} / {totalCount}
              </strong>
            </span>
            {draft.draft ? (
              <>
                <span className="dsh-cs-summary-sep" aria-hidden="true">
                  ·
                </span>
                <span className="dsh-cs-summary-item">
                  <span>{t('page.summaryTimeout')}</span>
                  <strong>{draft.draft.defaultTimeout} ms</strong>
                </span>
              </>
            ) : null}
          </div>

          <Button
            variant="secondary"
            size="sm"
            loading={draft.refreshing}
            disabled={draft.loading || draft.saving}
            icon={<IconRefresh size={14} />}
            onClick={() => void handleRefresh()}
          >
            {draft.refreshing ? t('page.refreshing') : t('page.refresh')}
          </Button>
        </header>

        {providerOverride ? (
          <Banner
            variant="warn"
            title={t('page.providerOverrideTitle')}
            description={t('page.providerOverrideDesc', {
              provider: providerOverride,
            })}
          />
        ) : null}

        {draft.loading ? (
          <SkeletonList rows={5} ariaLabel={t('page.loading')} />
        ) : draft.loadError ? (
          <Banner
            variant="error"
            title={t('page.loadFailedTitle')}
            description={draft.loadError}
            actions={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => void draft.reload()}
              >
                {t('page.retry')}
              </Button>
            }
          />
        ) : (
          <>
            <Tabs
              tabs={tabs}
              activeTab={activeTab}
              onChange={setActiveTab}
              ariaLabel={t('tabs.label')}
              baseId={baseId}
            />

            <div
              role="tabpanel"
              id={`${baseId}-panel-${activeTab}`}
              aria-labelledby={`${baseId}-tab-${activeTab}`}
            >
              {activeTab === 'config' ? (
                <EngineConfigTab
                  draft={draft}
                  localeTag={resolvedLocale}
                  onRequestSave={handleRequestSave}
                />
              ) : (
                <TestSearchTab
                  draft={draft}
                  active={activeTab === 'test'}
                  onGoToConfig={() => setActiveTab('config')}
                />
              )}
            </div>
          </>
        )}

        <ConfirmDialog
          open={confirmClearOpen}
          title={t('confirm.clearTitle')}
          description={t('confirm.clearDesc')}
          cancelLabel={t('confirm.clearCancel')}
          confirmLabel={t('confirm.clearConfirm')}
          closeLabel={t('confirm.clearClose')}
          busy={draft.saving}
          onCancel={() => {
            if (!draft.saving) setConfirmClearOpen(false)
          }}
          onConfirm={() => void executeSave()}
        >
          <ul className="dsh-cs-confirm-list">
            {draft.clearedEngineIds.map((engineId) => {
              const keyRef = draft.keyUpdates[engineId]?.keyRef ?? ''
              return (
                <li key={engineId} className="dsh-cs-confirm-item">
                  <span className="dsh-cs-confirm-engine">
                    {t(`engines.${engineId}.name`)}
                  </span>
                  <span className="dsh-cs-confirm-keyref">{keyRef}</span>
                </li>
              )
            })}
          </ul>
          <p className="dsh-cs-confirm-note">{t('confirm.clearSafety')}</p>
        </ConfirmDialog>
      </section>
    </PortalProvider>
  )
}
