import { createElement } from 'react'
import type { Context } from '@deepseek-ai/cordis'
import type { TranslateNS } from '@deepseek-ai/dsh-client-ui-slots/client'
// Side-effect type imports: bring in Cordis context augmentation for slots,
// locale, contextMenus, Plugin Manager config slot, and global slot hooks
// (including useDocumentPortal). None emit runtime imports.
import type {} from '@deepseek-ai/dsh-client-modules/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-context-menu/client'
import type {} from '@deepseek-ai/dsh-client-ui-plugin-manager/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import { SettingsPage } from './components/SettingsPage.tsx'
import { I18nProvider, type Translator } from './i18n.ts'
import { en, zh } from './locales/index.ts'
import type { DocumentPortalFactory } from './ui/PortalContext.tsx'
import { CSS } from './ui/styles.ts'

export const NS = 'cust-search'
export const BUNDLE_NAME = '@local/dsh-cust-search'
export const ROW_CONFIG_KEY = '@local/dsh-cust-search#web-search-custom'
export const name = 'cust-search-client'
export const inject = ['slots', 'locale'] as const

interface CustSearchConfigProps {
  t: TranslateNS<typeof NS>
  view?: 'summary' | 'page'
  useDocumentPortal?: DocumentPortalFactory
  notify: (text: string, success?: boolean) => void
}

function CustSearchConfig({
  t,
  view,
  useDocumentPortal,
  notify,
}: CustSearchConfigProps) {
  if (view === 'summary') {
    return createElement('span', null, t('page.summary'))
  }
  return createElement(
    I18nProvider,
    { translator: t as Translator },
    createElement(SettingsPage, { useDocumentPortal, notify }),
  )
}

export function apply(ctx: Context): void {
  ctx.effect(
    () => ctx.locale.register(NS, { zh, en }),
    'cust-search: dictionaries',
  )

  ctx.effect(() => {
    const style = document.createElement('style')
    style.dataset.plugin = BUNDLE_NAME
    style.textContent = CSS
    document.head.appendChild(style)
    return () => {
      style.remove()
    }
  }, 'cust-search: styles')

  const notify = (text: string, success?: boolean): void => {
    const contextMenus = ctx.get('contextMenus')
    if (contextMenus) {
      contextMenus.notify(text, success)
    }
  }

  ctx.slots.inject('plugins.row.config', () =>
    ctx.slots.register(
      {
        name: 'plugins.row.config',
        key: ROW_CONFIG_KEY,
        locale: NS,
        inject: () => ({ notify }),
      },
      CustSearchConfig,
    ),
  )
}
