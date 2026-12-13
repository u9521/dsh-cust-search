// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// dsh-client-locale/src/client/index.ts statically imports LanguageRow.tsx and
// settings-store.ts for its apply() entry, which pull in packages not installed
// in this plugin workspace. LocaleRuntime itself does not call them.
vi.mock('@deepseek-ai/dsh-client-ui-primitives/client', () => ({
  IconChevronDownOutlineRegular: () => null,
  Menu: () => null,
}))
vi.mock('@deepseek-ai/dsh-client-store', () => ({
  defineStore: (spec: unknown) => spec,
}))

import * as React from 'react'
import { Context } from '@deepseek-ai/cordis'
import { LocaleRuntime } from '@deepseek-ai/dsh-client-locale/client'
import { apply as applyRenderer } from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {
  HostObservable,
  PropsRenderSlots,
  StandardSourceBinding,
} from '@deepseek-ai/dsh-client-ui-slots/client'
import type {} from '@deepseek-ai/dsh-client-ui-plugin-manager/client'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import * as CustSearchClient from '../src/client/index.ts'
import type {
  CustSearchStorage,
  EngineDefinition,
  GetConfigResponse,
} from '../src/types.ts'

const BASE_CONFIG: CustSearchStorage = {
  defaultTimeout: 8000,
  enginesOrder: ['bing', 'tavily'],
  engineConfigs: {
    bing: { timeout: 6000, market: 'zh-CN' },
    tavily: { timeout: 8000, keyRef: 'TAVILY_API_KEY' },
  },
}

const BASE_DEFINITIONS: EngineDefinition[] = [
  {
    id: 'bing',
    type: 'free',
    hasKey: false,
    keySource: 'none',
  },
  {
    id: 'tavily',
    type: 'keyed',
    defaultKeyRef: 'TAVILY_API_KEY',
    hasKey: true,
    keySource: 'credentials',
  },
]

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  })
}

async function setupPluginHost() {
  const ctx = new Context()
  applyRenderer(ctx)
  const absentBinding: StandardSourceBinding = {
    key: undefined,
    hooks: {},
    keyedHooks: {},
    props: {},
  }
  const absentScopeSource: HostObservable<StandardSourceBinding> = {
    getSnapshot: () => absentBinding,
    subscribe: () => () => {},
  }
  ctx.slots.installScope('session', {
    current: absentScopeSource,
    bindingSource: () => absentScopeSource,
  })
  const locale = new LocaleRuntime(ctx)
  locale.setLocale('en')
  ctx.provide('locale', locale)
  ctx.slots.installLocale(locale)
  const fiber = ctx.plugin(CustSearchClient)
  await fiber.inertia
  return { ctx, locale, fiber }
}

function declareBundleConfigRoot(ctx: Context): () => void {
  function TestBundleConfigRoot({
    renderSlot,
  }: PropsRenderSlots<'plugins.bundle.config'>) {
    return React.createElement(
      'div',
      { 'data-testid': 'bundle-config-host' },
      renderSlot(
        'plugins.bundle.config',
        { view: 'page' },
        { entryKey: CustSearchClient.BUNDLE_NAME },
      ),
    )
  }

  return ctx.slots.register(
    {
      name: 'root',
      children: {
        'plugins.bundle.config': { kind: 'keyed', scope: 'root' },
      },
    },
    TestBundleConfigRoot,
  )
}

describe('CustSearchClient plugin', () => {
  const activeContexts: Context[] = []

  beforeEach(() => {
    vi.restoreAllMocks()
  })

  afterEach(async () => {
    cleanup()
    vi.unstubAllGlobals()
    while (activeContexts.length > 0) {
      const ctx = activeContexts.pop()
      await ctx?.fiber.dispose()
    }
  })

  it('registers en/zh dictionaries, injects styles, and registers plugins.bundle.config once declared', async () => {
    const { ctx, locale, fiber } = await setupPluginHost()
    activeContexts.push(ctx)

    expect(fiber.uid).not.toBeNull()

    const translate = locale.bind(CustSearchClient.NS)
    expect(translate('footer.save')).toBe('Save Config')
    locale.setLocale('zh')
    expect(translate('footer.save')).toBe('保存配置')
    locale.setLocale('en')

    const styleEl = document.head.querySelector(
      `style[data-plugin="${CustSearchClient.BUNDLE_NAME}"]`,
    )
    expect(styleEl).not.toBeNull()
    expect(styleEl?.textContent).toContain('.dsh-cs-container')

    expect(ctx.slots.entries('plugins.bundle.config')).toHaveLength(0)
    declareBundleConfigRoot(ctx)
    const entries = ctx.slots.entries('plugins.bundle.config')
    expect(entries).toHaveLength(1)
    expect(entries[0]?.options.key).toBe(CustSearchClient.BUNDLE_NAME)
  })

  it('renders SettingsView via SlotRegistry with translations, SVG icons, and FooterBar notices', async () => {
    let currentConfig: CustSearchStorage = structuredClone(BASE_CONFIG)
    let saveFailNext = false

    const fetchMock = vi.fn(
      async (input: RequestInfo | URL, init?: RequestInit) => {
        const url =
          typeof input === 'string'
            ? input
            : input instanceof URL
              ? input.toString()
              : input.url
        if (url.endsWith('/api/cust-search/get-config')) {
          const payload: GetConfigResponse = {
            config: structuredClone(currentConfig),
            definitions: BASE_DEFINITIONS,
          }
          return jsonResponse({ ok: true, data: payload })
        }
        if (url.endsWith('/api/cust-search/set-config')) {
          if (saveFailNext) {
            return jsonResponse({ ok: false, error: 'disk full' }, 500)
          }
          const body = JSON.parse(
            String(init?.body ?? '{}'),
          ) as CustSearchStorage
          currentConfig = {
            defaultTimeout: body.defaultTimeout,
            enginesOrder: body.enginesOrder,
            engineConfigs: body.engineConfigs,
          }
          return jsonResponse({ ok: true })
        }
        throw new Error(`Unexpected fetch URL: ${url}`)
      },
    )
    vi.stubGlobal('fetch', fetchMock)

    const { ctx, locale } = await setupPluginHost()
    activeContexts.push(ctx)
    declareBundleConfigRoot(ctx)

    const rendered = render(ctx.slots.renderSlot('root', {}))

    await screen.findByText('Save Config')
    expect(screen.getByText('Global Default Timeout:')).toBeTruthy()
    expect(screen.getByText('Test Search')).toBeTruthy()
    expect(screen.getByText('Bing Search')).toBeTruthy()
    expect(screen.getByText('Tavily Search')).toBeTruthy()
    expect(rendered.container.querySelectorAll('svg').length).toBeGreaterThan(0)

    // Switch locale dynamically and confirm SettingsView re-renders in Chinese
    act(() => {
      locale.setLocale('zh')
    })
    await screen.findByText('保存配置')
    expect(screen.getByText('全局默认超时:')).toBeTruthy()
    act(() => {
      locale.setLocale('en')
    })
    await screen.findByText('Save Config')

    // 1) Dirty state shows warning FooterBar notice
    const timeoutInput = rendered.container.querySelector(
      '.dsh-cs-timeout-group input[type="number"]',
    ) as HTMLInputElement | null
    expect(timeoutInput).not.toBeNull()
    fireEvent.change(timeoutInput!, { target: { value: '9500' } })

    const warningNotice = rendered.container.querySelector(
      '.dsh-cs-footer-notice.warning',
    )
    expect(warningNotice).not.toBeNull()
    expect(warningNotice?.textContent).toContain(
      'Configuration modified. Save config to apply.',
    )

    // 2) Successful save shows success FooterBar notice
    fireEvent.click(screen.getByRole('button', { name: 'Save Config' }))
    await waitFor(() => {
      const successNotice = rendered.container.querySelector(
        '.dsh-cs-footer-notice.success',
      )
      expect(successNotice).not.toBeNull()
      expect(successNotice?.textContent).toContain(
        'Configuration saved and active',
      )
    })

    // 3) Failed save shows error FooterBar notice
    saveFailNext = true
    fireEvent.change(timeoutInput!, { target: { value: '10500' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save Config' }))
    await waitFor(() => {
      const errorNotice = rendered.container.querySelector(
        '.dsh-cs-footer-notice.error',
      )
      expect(errorNotice).not.toBeNull()
      expect(errorNotice?.textContent).toContain('Save failed: HTTP 500')
    })
  })

  it('removes injected styles and unregisters plugins.bundle.config when disposed', async () => {
    const { ctx, locale, fiber } = await setupPluginHost()
    activeContexts.push(ctx)
    declareBundleConfigRoot(ctx)

    expect(
      document.head.querySelector(
        `style[data-plugin="${CustSearchClient.BUNDLE_NAME}"]`,
      ),
    ).not.toBeNull()
    expect(ctx.slots.entries('plugins.bundle.config')).toHaveLength(1)

    await fiber.dispose()

    expect(
      document.head.querySelector(
        `style[data-plugin="${CustSearchClient.BUNDLE_NAME}"]`,
      ),
    ).toBeNull()
    expect(ctx.slots.entries('plugins.bundle.config')).toHaveLength(0)
    expect(locale.bind(CustSearchClient.NS)('footer.save')).toBe('footer.save')
  })
})
