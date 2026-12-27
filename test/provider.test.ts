import { test } from 'node:test'
import assert from 'node:assert/strict'
import { WebError } from '@deepseek-ai/dsh-web'
import { CustSearchProvider } from '../src/server/provider.ts'
import { buildEngineRegistry } from '../src/server/engines/index.ts'
import { DEFAULT_STORAGE } from '../src/server/domain.ts'
import type { ConfigStore } from '../src/server/config.ts'
import type {
  CustSearchStorage,
  EngineContext,
  SearchEngine,
} from '../src/types.ts'

const storeOf = (config: CustSearchStorage): ConfigStore => ({
  read: () => config,
  write: async () => {},
})

const stub = (
  id: string,
  behaviour: () => Promise<
    never | { sources: { url: string }[]; truncated: boolean }
  >,
): SearchEngine => ({
  id,
  type: 'free',
  search: behaviour as SearchEngine['search'],
})

/**
 * A stub that answers readiness the way Perplexity does: it has a keyRef and
 * refuses to run without a value. Declaring `defaultKeyRef` alone is NOT what
 * makes an engine unready — Tavily, Exa, Keenable, Firecrawl, and Parallel all
 * declare one and still fall back to a keyless channel — so the stub has to
 * carry an explicit `ready()`.
 */
const keyRequiredStub = (id: string): SearchEngine => ({
  ...stub(id, async () => ({
    sources: [{ url: 'https://a' }],
    truncated: false,
  })),
  type: 'keyed',
  defaultKeyRef: 'STUB_API_KEY',
  ready: async (ctx) => {
    const keyRef = ctx.engineConfig.keyRef || 'STUB_API_KEY'
    const value = await ctx.resolveApiKey(keyRef)
    return value !== undefined && value.length > 0
  },
})

function provider(
  engines: SearchEngine[],
  config: CustSearchStorage = DEFAULT_STORAGE,
  resolveApiKey: EngineContext['resolveApiKey'] = async () => undefined,
) {
  const byId = new Map(engines.map((e) => [e.id, e]))
  return new CustSearchProvider({
    config: storeOf(config),
    engines: {
      get: (id) => byId.get(id),
      all: () => engines,
      definitions: () => [],
    },
    resolveApiKey,
    run: async (engine) => {
      try {
        const result = await engine.search(
          { query: 'q', maxResults: 5 },
          {} as never,
          new AbortController().signal,
        )
        return { ok: true, result }
      } catch (error) {
        return { ok: false, error: (error as Error).message }
      }
    },
  })
}

test('the first engine with a result wins', async () => {
  const calls: string[] = []
  const p = provider(
    [
      stub('a', async () => {
        calls.push('a')
        return { sources: [{ url: 'https://a' }], truncated: false }
      }),
      stub('b', async () => {
        calls.push('b')
        return { sources: [{ url: 'https://b' }], truncated: false }
      }),
    ],
    { ...DEFAULT_STORAGE, enginesOrder: ['a', 'b'] },
  )
  const result = await p.search({ query: 'q', maxResults: 5 })
  assert.deepEqual(calls, ['a'])
  assert.equal(result?.sources[0]?.url, 'https://a')
})

test('a failing engine is skipped in configured order', async () => {
  const calls: string[] = []
  const p = provider(
    [
      stub('a', async () => {
        calls.push('a')
        throw new Error('down')
      }),
      stub('b', async () => {
        calls.push('b')
        return { sources: [{ url: 'https://b' }], truncated: false }
      }),
    ],
    { ...DEFAULT_STORAGE, enginesOrder: ['a', 'b'] },
  )
  const result = await p.search({ query: 'q', maxResults: 5 })
  assert.deepEqual(calls, ['a', 'b'])
  assert.equal(result?.sources[0]?.url, 'https://b')
})

test('an unknown engine id is skipped, not fatal', async () => {
  const p = provider(
    [
      stub('b', async () => ({
        sources: [{ url: 'https://b' }],
        truncated: false,
      })),
    ],
    { ...DEFAULT_STORAGE, enginesOrder: ['ghost', 'b'] },
  )
  const result = await p.search({ query: 'q', maxResults: 5 })
  assert.equal(result?.sources[0]?.url, 'https://b')
})

test('exhausting every engine reports what was tried', async () => {
  const p = provider(
    [
      stub('a', async () => {
        throw new Error('one')
      }),
      stub('b', async () => {
        throw new Error('two')
      }),
    ],
    { ...DEFAULT_STORAGE, enginesOrder: ['a', 'b'] },
  )
  await assert.rejects(
    p.search({ query: 'q', maxResults: 5 }),
    (error: unknown) => {
      const message = (error as Error).message
      return message.includes('a: one') && message.includes('b: two')
    },
  )
})

test('a blank query is rejected before any engine runs', async () => {
  let called = false
  const p = provider([
    stub('a', async () => {
      called = true
      return { sources: [{ url: 'https://a' }], truncated: false }
    }),
  ])
  await assert.rejects(p.search({ query: '   ', maxResults: 5 }))
  assert.equal(called, false)
})

test('a chain with no usable engine reports not ready', async () => {
  const p = provider([keyRequiredStub('keyed')], {
    ...DEFAULT_STORAGE,
    enginesOrder: ['keyed'],
  })
  assert.equal(await p.ready(undefined), false)
})

test('one usable engine makes the whole chain ready', async () => {
  const p = provider(
    [
      keyRequiredStub('keyed'),
      stub('free', async () => ({
        sources: [{ url: 'https://b' }],
        truncated: false,
      })),
    ],
    { ...DEFAULT_STORAGE, enginesOrder: ['keyed', 'free'] },
  )
  assert.equal(await p.ready(undefined), true)
})

test('a keyed engine is ready once its reference resolves', async () => {
  const p = provider(
    [keyRequiredStub('keyed')],
    { ...DEFAULT_STORAGE, enginesOrder: ['keyed'] },
    async () => 'a-secret',
  )
  assert.equal(await p.ready('deepseek'), true)
})

test('an adapter that answers for itself decides its own readiness', async () => {
  const stubWithReady = (id: string, ready: boolean): SearchEngine => ({
    ...stub(id, async () => ({
      sources: [{ url: 'https://a' }],
      truncated: false,
    })),
    ready: async () => ready,
  })
  const notReady = provider(
    [stubWithReady('bridge', false)],
    { ...DEFAULT_STORAGE, enginesOrder: ['bridge'] },
    async () => 'a-secret',
  )
  assert.equal(await notReady.ready(undefined), false)

  const ready = provider([stubWithReady('bridge', true)], {
    ...DEFAULT_STORAGE,
    enginesOrder: ['bridge'],
  })
  assert.equal(await ready.ready(undefined), true)
})

test('a keyRef alone does not make an engine unready', async () => {
  // Tavily, Exa, Keenable, Firecrawl, and Parallel all declare a defaultKeyRef
  // and all fall back to a keyless channel. Inferring readiness from the
  // declaration would hide web_search on a chain that works.
  const fallbackStub: SearchEngine = {
    ...stub('fallback', async () => ({
      sources: [{ url: 'https://a' }],
      truncated: false,
    })),
    type: 'keyed',
    defaultKeyRef: 'STUB_API_KEY',
  }
  const p = provider([fallbackStub], {
    ...DEFAULT_STORAGE,
    enginesOrder: ['fallback'],
  })
  assert.equal(await p.ready(undefined), true)
})

test('readiness never throws into the seam', async () => {
  const p = provider(
    [keyRequiredStub('keyed')],
    { ...DEFAULT_STORAGE, enginesOrder: ['keyed'] },
    async () => {
      throw new Error('store unreadable')
    },
  )
  assert.equal(await p.ready(undefined), false)
})

test('an empty enginesOrder is not replaced by defaults: not ready and no engine runs', async () => {
  let called = false
  const p = provider(
    [
      stub('a', async () => {
        called = true
        return { sources: [{ url: 'https://a' }], truncated: false }
      }),
    ],
    { ...DEFAULT_STORAGE, enginesOrder: [] },
  )
  assert.equal(await p.ready(undefined), false)
  await assert.rejects(
    p.search({ query: 'q', maxResults: 5 }),
    (error: unknown) =>
      error instanceof WebError &&
      /no search engines are enabled/i.test(error.message),
  )
  assert.equal(called, false)
})

test('the request llmProvider is forwarded to the engine runner', async () => {
  const seen: Array<string | undefined> = []
  const engines = [
    stub('a', async () => ({
      sources: [{ url: 'https://a' }],
      truncated: false,
    })),
  ]
  const byId = new Map(engines.map((engine) => [engine.id, engine]))
  const p = new CustSearchProvider({
    config: storeOf({ ...DEFAULT_STORAGE, enginesOrder: ['a'] }),
    engines: {
      get: (id) => byId.get(id),
      all: () => engines,
      definitions: () => [],
    },
    resolveApiKey: async () => undefined,
    run: async (_engine, _storage, _query, _maxResults, llmProvider) => {
      seen.push(llmProvider)
      return {
        ok: true,
        result: { sources: [{ url: 'https://a' }], truncated: false },
      }
    },
  })
  await p.search({
    query: 'q',
    maxResults: 5,
    llmProvider: 'deepseek-official',
  })
  assert.deepEqual(seen, ['deepseek-official'])
})

test('the registry is the one the host built', () => {
  const registry = buildEngineRegistry()
  assert.ok(registry.get('tavily'))
  assert.equal(registry.all().length, 11)
})
/**
 * DSH 0.2.2 added `title`/`description` to `WebSearchProvider` and made
 * `listProviders()` the source of the official settings page's provider menus.
 * A plugin provider without them shows up there as its bare id, so these two
 * fields are user-visible behavior, not decoration.
 */
test('the provider declares the picker metadata the seam exposes', () => {
  const p = provider([])
  assert.equal(p.title, 'Custom Web Search')
  assert.ok(
    typeof p.description === 'object' &&
      p.description !== null &&
      typeof p.description.en === 'string' &&
      p.description.en.length > 0,
    'description must be localized text with a required en entry',
  )
  // A zh entry, when present, must be a real translation rather than a copy.
  assert.ok(typeof p.description.zh === 'string' && p.description.zh.length > 0)
  assert.notEqual(p.description.zh, p.description.en)
})
