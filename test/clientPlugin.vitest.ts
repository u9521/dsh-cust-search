// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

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
import type {} from '@deepseek-ai/dsh-client-ui-context-menu/client'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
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
  {
    id: 'searxng',
    type: 'free',
    hasKey: false,
    keySource: 'none',
  },
]

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  })
}

async function setupPluginHost(options?: {
  notify?: (text: string, success?: boolean) => void
}) {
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
  if (options?.notify) {
    ctx.provide('contextMenus', {
      notify: options.notify,
    } as never)
  }
  const fiber = ctx.plugin(CustSearchClient)
  await fiber.inertia
  return { ctx, locale, fiber }
}

function declareRowConfigRoot(
  ctx: Context,
  view: 'summary' | 'page' = 'page',
): () => void {
  function TestRowConfigRoot({
    renderSlot,
  }: PropsRenderSlots<'plugins.row.config'>) {
    return React.createElement(
      'div',
      { 'data-testid': 'row-config-host' },
      renderSlot(
        'plugins.row.config',
        { view },
        { entryKey: CustSearchClient.ROW_CONFIG_KEY },
      ),
    )
  }

  return ctx.slots.register(
    {
      name: 'root',
      children: {
        'plugins.row.config': { kind: 'keyed', scope: 'root' },
      },
    },
    TestRowConfigRoot,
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

  it('registers en/zh dictionaries, injects isolated styles, and registers plugins.row.config', async () => {
    const { ctx, locale, fiber } = await setupPluginHost()
    activeContexts.push(ctx)

    expect(fiber.uid).not.toBeNull()

    const translate = locale.bind(CustSearchClient.NS)
    expect(translate('config.save')).toBe('Save Config')
    locale.setLocale('zh')
    expect(translate('config.save')).toBe('保存配置')
    locale.setLocale('en')

    const styleEl = document.head.querySelector(
      `style[data-plugin="${CustSearchClient.BUNDLE_NAME}"]`,
    )
    expect(styleEl).not.toBeNull()
    const css = styleEl?.textContent ?? ''
    expect(css).toContain('.dsh-cs-root')
    expect(css).toContain('container-name: cust-search')
    expect(css).toContain('@container cust-search (max-width: 500px)')
    expect(css).toContain('.dsh-cs-input.dsh-cs-timeout-input')
    expect(css).not.toContain('flex: 1 1 240px')
    expect(css).not.toContain('@media (max-width: 767px)')
    expect(css).not.toContain(':has(')
    expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b/)
    expect(css).not.toMatch(/\b(rgb|rgba|hsl|hsla)\(/)

    expect(ctx.slots.entries('plugins.row.config')).toHaveLength(0)
    declareRowConfigRoot(ctx)
    const entries = ctx.slots.entries('plugins.row.config')
    expect(entries).toHaveLength(1)
    expect(entries[0]?.options.key).toBe(CustSearchClient.ROW_CONFIG_KEY)
  })

  it('renders localized one-line summary for view="summary" without mounting SettingsPage', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const { ctx, locale } = await setupPluginHost()
    activeContexts.push(ctx)
    declareRowConfigRoot(ctx, 'summary')

    render(ctx.slots.renderSlot('root', {}))
    expect(
      screen.getByText(
        'Multi-engine web search chain with priority ordering, credentials, and live testing.',
      ),
    ).toBeTruthy()
    expect(screen.queryByRole('tablist')).toBeNull()
    expect(fetchMock).not.toHaveBeenCalled()

    act(() => {
      locale.setLocale('zh')
    })
    expect(
      screen.getByText(
        '多引擎网页搜索回退链，支持顺序调整、密钥配置与在线测试。',
      ),
    ).toBeTruthy()
  })

  it('shows provider override banner, handles global timeout, Switch toggle, drawer edits, discard, and save with toast', async () => {
    let currentConfig: CustSearchStorage = structuredClone(BASE_CONFIG)
    let saveFailNext = false
    let selectedProvider = 'other-provider'
    const notify = vi.fn<(text: string, success?: boolean) => void>()

    const fetchMock = vi.fn(
      async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input)
        if (url.endsWith('/api/cust-search/get-config')) {
          const data: GetConfigResponse = {
            config: structuredClone(currentConfig),
            definitions: structuredClone(BASE_DEFINITIONS),
            selectedSearchProvider: selectedProvider,
          }
          return jsonResponse({ ok: true, data })
        }
        if (url.endsWith('/api/cust-search/set-config')) {
          if (saveFailNext) {
            saveFailNext = false
            return jsonResponse({ ok: false, error: 'HTTP 500' }, 500)
          }
          const body = JSON.parse(
            String(init?.body ?? '{}'),
          ) as CustSearchStorage
          currentConfig = {
            defaultTimeout: body.defaultTimeout,
            enginesOrder: body.enginesOrder,
            engineConfigs: body.engineConfigs,
          }
          selectedProvider = 'cust-search'
          return jsonResponse({ ok: true })
        }
        throw new Error(`Unexpected fetch: ${url}`)
      },
    )
    vi.stubGlobal('fetch', fetchMock)

    const { ctx, locale } = await setupPluginHost({ notify })
    activeContexts.push(ctx)
    declareRowConfigRoot(ctx)

    const rendered = render(ctx.slots.renderSlot('root', {}))

    // Provider override warning banner is visible
    await screen.findByText('Another search provider is currently active')
    expect(screen.getByText(/other-provider/)).toBeTruthy()
    expect(screen.getByText('2 / 3')).toBeTruthy()
    expect(screen.getByText('Bing Search')).toBeTruthy()
    expect(screen.getByText('Tavily Search')).toBeTruthy()
    expect(screen.getByText('SearXNG')).toBeTruthy()

    // Locale switching updates UI live
    act(() => {
      locale.setLocale('zh')
    })
    await screen.findByText('当前由其他搜索提供方接管')
    act(() => {
      locale.setLocale('en')
    })
    await screen.findByText('Another search provider is currently active')

    // Clearing global timeout shows inline validation error without snapping back
    const timeoutInput = screen.getByLabelText(
      'Global default timeout in milliseconds',
    ) as HTMLInputElement
    fireEvent.change(timeoutInput, { target: { value: '' } })
    expect(timeoutInput.value).toBe('')
    expect(
      screen.getByText('Enter a positive integer in milliseconds.'),
    ).toBeTruthy()
    fireEvent.blur(timeoutInput)
    expect(timeoutInput.value).toBe('8000')

    // Editing global timeout displays inline ChangeBar
    fireEvent.change(timeoutInput, { target: { value: '9500' } })
    expect(
      screen.getByText('Unsaved changes. Save configuration to apply.'),
    ).toBeTruthy()

    // Refresh while dirty preserves draft and notifies status-only refresh
    fireEvent.click(screen.getByRole('button', { name: 'Refresh' }))
    await waitFor(() => {
      expect(notify).toHaveBeenCalledWith(
        'Refreshed credential status and provider state without overwriting unsaved drafts',
        true,
      )
    })
    expect(timeoutInput.value).toBe('9500')

    // Discard Changes reverts global timeout and hides ChangeBar
    fireEvent.click(screen.getByRole('button', { name: 'Discard Changes' }))
    expect(timeoutInput.value).toBe('8000')
    expect(
      screen.queryByText('Unsaved changes. Save configuration to apply.'),
    ).toBeNull()

    // Toggle SearXNG on via Switch -> moves into Enabled Chain
    const searxSwitch = screen.getByRole('switch', { name: 'Enable SearXNG' })
    fireEvent.click(searxSwitch)
    expect(screen.getByText('3 / 3')).toBeTruthy()

    // Expand SearXNG drawer and verify trailing comma/space is preserved
    const searxRow = rendered.container.querySelector(
      '[data-engine-id="searxng"]',
    ) as HTMLElement
    fireEvent.click(within(searxRow).getByRole('button', { name: 'Configure' }))
    const searxInput = within(searxRow).getByLabelText(
      'Custom SearXNG instances',
    ) as HTMLInputElement
    fireEvent.change(searxInput, {
      target: { value: 'https://searx.be, ' },
    })
    expect(searxInput.value).toBe('https://searx.be, ')
    fireEvent.change(searxInput, {
      target: { value: 'https://searx.be, https://priv.au' },
    })
    expect(searxInput.value).toBe('https://searx.be, https://priv.au')

    // Failed save renders error Banner
    saveFailNext = true
    fireEvent.click(screen.getByRole('button', { name: 'Save Config' }))
    await screen.findByText('Failed to save configuration')

    // Successful save clears banner, hides override banner, fires toast
    fireEvent.click(screen.getByRole('button', { name: 'Save Config' }))
    await waitFor(() => {
      expect(notify).toHaveBeenCalledWith('Saved search configuration', true)
    })
    expect(
      screen.queryByText('Another search provider is currently active'),
    ).toBeNull()
    expect(currentConfig.enginesOrder).toEqual(['bing', 'tavily', 'searxng'])
    expect(currentConfig.engineConfigs.searxng?.instances).toEqual([
      'https://searx.be',
      'https://priv.au',
    ])
  })

  it('requires L2 ConfirmDialog before saving when clearing a stored credential', async () => {
    const capture: {
      payload: { keyUpdates?: Record<string, { value: string }> } | null
    } = { payload: null }
    const notify = vi.fn<(text: string, success?: boolean) => void>()

    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input)
        if (url.endsWith('/api/cust-search/get-config')) {
          return jsonResponse({
            ok: true,
            data: {
              config: structuredClone(BASE_CONFIG),
              definitions: structuredClone(BASE_DEFINITIONS),
            },
          })
        }
        if (url.endsWith('/api/cust-search/set-config')) {
          capture.payload = JSON.parse(String(init?.body ?? '{}')) as {
            keyUpdates?: Record<string, { value: string }>
          }
          return jsonResponse({ ok: true })
        }
        throw new Error(`Unexpected fetch: ${url}`)
      }),
    )

    const { ctx } = await setupPluginHost({ notify })
    activeContexts.push(ctx)
    declareRowConfigRoot(ctx)

    const rendered = render(ctx.slots.renderSlot('root', {}))
    await screen.findByText('Tavily Search')

    const tavilyRow = rendered.container.querySelector(
      '[data-engine-id="tavily"]',
    ) as HTMLElement
    fireEvent.click(
      within(tavilyRow).getByRole('button', { name: 'Configure' }),
    )
    fireEvent.click(
      within(tavilyRow).getByRole('button', { name: 'Clear Key' }),
    )

    // ChangeBar appears mentioning Tavily; save is not sent yet
    expect(
      screen.getByText(/Marked to clear credentials for Tavily Search/),
    ).toBeTruthy()
    expect(capture.payload).toBeNull()

    // Clicking Save Config opens ConfirmDialog with Cancel focused
    fireEvent.click(screen.getByRole('button', { name: 'Save Config' }))
    const dialog = await screen.findByRole('dialog')
    expect(
      within(dialog).getByText('Save and clear stored credentials?'),
    ).toBeTruthy()
    expect(within(dialog).getByText('TAVILY_API_KEY')).toBeTruthy()
    expect(document.activeElement).toBe(
      within(dialog).getByRole('button', { name: 'Cancel' }),
    )
    expect(capture.payload).toBeNull()

    // Confirming persists key clear and fires toast
    fireEvent.click(
      within(dialog).getByRole('button', { name: 'Save and Clear Keys' }),
    )
    await waitFor(() => {
      expect(notify).toHaveBeenCalledWith(
        'Saved configuration and cleared 1 credential(s)',
        true,
      )
    })
    expect(capture.payload).not.toBeNull()
    expect(capture.payload?.keyUpdates?.tavily?.value).toBe('')
  })

  it('switches to Test Search tab, distinguishes empty/success/failed, and expands distinct summary/snippet', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input)
        if (url.endsWith('/api/cust-search/get-config')) {
          return jsonResponse({
            ok: true,
            data: {
              config: {
                defaultTimeout: 8000,
                enginesOrder: ['bing', 'tavily', 'searxng'],
                engineConfigs: BASE_CONFIG.engineConfigs,
              },
              definitions: structuredClone(BASE_DEFINITIONS),
            },
          })
        }
        if (url.endsWith('/api/cust-search/test-engine')) {
          const body = JSON.parse(String(init?.body ?? '{}')) as {
            engineId: string
          }
          if (body.engineId === 'bing') {
            return jsonResponse({
              ok: true,
              data: {
                engineId: 'bing',
                durationMs: 120,
                result: {
                  truncated: false,
                  sources: [
                    {
                      url: 'https://example.com/article',
                      title: 'Example Article',
                      summary: 'Primary model summary text.',
                      snippet: 'Shorter display snippet text.',
                    },
                  ],
                },
              },
            })
          }
          if (body.engineId === 'tavily') {
            return jsonResponse({
              ok: true,
              data: {
                engineId: 'tavily',
                durationMs: 95,
                result: { truncated: false, sources: [] },
              },
            })
          }
          return jsonResponse({
            ok: false,
            data: {
              engineId: 'searxng',
              durationMs: 55,
              error: 'Upstream unavailable',
            },
          })
        }
        throw new Error(`Unexpected fetch: ${url}`)
      }),
    )

    const { ctx } = await setupPluginHost()
    activeContexts.push(ctx)
    declareRowConfigRoot(ctx)

    render(ctx.slots.renderSlot('root', {}))
    await screen.findByText('Bing Search')

    fireEvent.click(screen.getByRole('tab', { name: 'Test Search' }))
    const input = screen.getByLabelText('Enter search keywords…')
    fireEvent.change(input, { target: { value: 'deepseek' } })
    fireEvent.click(screen.getByRole('button', { name: 'Test Search' }))

    await screen.findByText('Tested 3: 1 with results, 1 empty, 1 failed')
    expect(screen.getByText('Primary model summary text.')).toBeTruthy()
    expect(screen.queryByText('Shorter display snippet text.')).toBeNull()
    expect(screen.getByText('No matching web results returned.')).toBeTruthy()
    expect(screen.getByText('Upstream unavailable')).toBeTruthy()

    // Explicit Show full text button reveals the distinct display snippet
    fireEvent.click(screen.getByRole('button', { name: 'Show full text' }))
    expect(screen.getByText('Shorter display snippet text.')).toBeTruthy()
  })

  it('removes injected styles and unregisters plugins.row.config when disposed', async () => {
    const { ctx, locale, fiber } = await setupPluginHost()
    activeContexts.push(ctx)
    declareRowConfigRoot(ctx)

    expect(
      document.head.querySelector(
        `style[data-plugin="${CustSearchClient.BUNDLE_NAME}"]`,
      ),
    ).not.toBeNull()
    expect(ctx.slots.entries('plugins.row.config')).toHaveLength(1)

    await fiber.dispose()

    expect(
      document.head.querySelector(
        `style[data-plugin="${CustSearchClient.BUNDLE_NAME}"]`,
      ),
    ).toBeNull()
    expect(ctx.slots.entries('plugins.row.config')).toHaveLength(0)
    expect(locale.bind(CustSearchClient.NS)('config.save')).toBe('config.save')
  })
})
