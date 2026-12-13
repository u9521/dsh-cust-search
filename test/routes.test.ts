import { registerHooks } from 'node:module'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import type { Context } from '@deepseek-ai/cordis'
import type { CredentialRef } from '@deepseek-ai/dsh-credentials'
import { DEFAULT_STORAGE } from '../src/server/domain.ts'
import type { ConfigStore } from '../src/server/config.ts'
import type {
  CustSearchStorage,
  EngineRegistry,
  SearchEngine,
} from '../src/types.ts'

// @deepseek-ai/dsh-credentials lists @deepseek-ai/dsh-launch-environment as an
// optional peer dependency that is not installed in the plugin workspace.
const LAUNCH_ENV_URL = 'stub:dsh-launch-environment'
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '@deepseek-ai/dsh-launch-environment') {
      return { url: LAUNCH_ENV_URL, shortCircuit: true }
    }
    return nextResolve(specifier, context)
  },
  load(url, context, nextLoad) {
    if (url === LAUNCH_ENV_URL) {
      return {
        format: 'module',
        source: 'export function launchEnvironmentOf() { return new Map() }',
        shortCircuit: true,
      }
    }
    return nextLoad(url, context)
  },
})

const { registerRoutes } = await import('../src/server/routes.ts')

interface RegisteredRoute {
  path: string
  methods: string[]
  requestBody?: string
  fetch: (request: Request) => Promise<Response>
}

function createHarness(options?: {
  initialConfig?: CustSearchStorage
  engines?: SearchEngine[]
  describeKey?: (ref: CredentialRef) => {
    configured: boolean
    source?: 'file' | 'env' | 'project-env' | 'user-env'
  }
}) {
  let currentConfig: CustSearchStorage =
    options?.initialConfig ?? structuredClone(DEFAULT_STORAGE)
  const routes = new Map<string, RegisteredRoute>()
  const setCalls: Array<{ ref: string; value: string }> = []
  const unsetCalls: string[] = []

  const config: ConfigStore = {
    read: () => currentConfig,
    write: async (next) => {
      currentConfig = next
    },
  }

  const engineList: SearchEngine[] = options?.engines ?? [
    {
      id: 'bing',
      type: 'free',
      search: async ({ query }) => ({
        sources: [
          {
            url: `https://example.com/?q=${encodeURIComponent(query)}`,
            title: query,
          },
        ],
        truncated: false,
      }),
    },
    {
      id: 'tavily',
      type: 'keyed',
      defaultKeyRef: 'TAVILY_API_KEY',
      search: async () => ({
        sources: [{ url: 'https://tavily.example', title: 'Tavily' }],
        truncated: false,
      }),
    },
  ]
  const byId = new Map(engineList.map((engine) => [engine.id, engine]))
  const engines: EngineRegistry = {
    get: (id) => byId.get(id),
    all: () => engineList,
    definitions: () =>
      engineList.map((engine) => ({
        id: engine.id,
        type: engine.type,
        ...(engine.defaultKeyRef
          ? { defaultKeyRef: engine.defaultKeyRef }
          : {}),
      })),
  }

  const connection = {
    fetch: {
      register: (route: RegisteredRoute) => {
        routes.set(route.path, route)
        return () => {
          routes.delete(route.path)
        }
      },
    },
  }

  const credentials = {
    describe: async (ref: CredentialRef) =>
      options?.describeKey?.(ref) ?? { configured: false },
    set: async (ref: CredentialRef, value: string) => {
      setCalls.push({ ref, value })
    },
    unset: async (ref: CredentialRef) => {
      unsetCalls.push(ref)
    },
  }

  const ctx = {
    get: (name: string) => {
      if (name === 'connection') return connection
      if (name === 'credentials') return credentials
      return undefined
    },
  } as unknown as Context

  registerRoutes(ctx, {
    config,
    engines,
    resolveApiKey: async () => undefined,
  })

  return {
    routes,
    getConfig: () => currentConfig,
    setCalls,
    unsetCalls,
  }
}

function jsonPost(path: string, rawBody: string): Request {
  return new Request(`http://127.0.0.1${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: rawBody,
  })
}

test('GET /api/cust-search/get-config returns 200 with config and key status', async () => {
  const harness = createHarness({
    describeKey: (ref) =>
      ref === 'TAVILY_API_KEY'
        ? { configured: true, source: 'file' }
        : { configured: false },
  })
  const route = harness.routes.get('/api/cust-search/get-config')
  assert.ok(route)
  assert.deepEqual(route.methods, ['GET'])

  const res = await route.fetch(
    new Request('http://127.0.0.1/api/cust-search/get-config', {
      method: 'GET',
    }),
  )
  assert.equal(res.status, 200)
  const body = (await res.json()) as {
    ok: boolean
    data: {
      config: CustSearchStorage
      definitions: Array<{ id: string; hasKey?: boolean; keySource?: string }>
    }
  }
  assert.equal(body.ok, true)
  assert.equal(body.data.config.defaultTimeout, DEFAULT_STORAGE.defaultTimeout)
  const bing = body.data.definitions.find((d) => d.id === 'bing')
  const tavily = body.data.definitions.find((d) => d.id === 'tavily')
  assert.equal(bing?.hasKey, false)
  assert.equal(bing?.keySource, 'none')
  assert.equal(tavily?.hasKey, true)
  assert.equal(tavily?.keySource, 'credentials')
})

test('POST /api/cust-search/set-config rejects malformed and non-object JSON with 400', async () => {
  const harness = createHarness()
  const route = harness.routes.get('/api/cust-search/set-config')
  assert.ok(route)

  for (const raw of ['{', 'null', '[]', '"str"']) {
    const res = await route.fetch(jsonPost('/api/cust-search/set-config', raw))
    assert.equal(res.status, 400, `expected 400 for body ${raw}`)
    const body = (await res.json()) as { ok: boolean; error: string }
    assert.equal(body.ok, false)
    assert.equal(typeof body.error, 'string')
    assert.ok(body.error.length > 0)
  }
})

test('POST /api/cust-search/set-config persists valid updates and credentials', async () => {
  const harness = createHarness()
  const route = harness.routes.get('/api/cust-search/set-config')
  assert.ok(route)

  const res = await route.fetch(
    jsonPost(
      '/api/cust-search/set-config',
      JSON.stringify({
        defaultTimeout: 12000,
        enginesOrder: ['tavily', 'bing'],
        engineConfigs: {
          bing: { timeout: 5000 },
          tavily: { keyRef: 'TAVILY_API_KEY' },
        },
        keyUpdates: {
          tavily: { keyRef: 'TAVILY_API_KEY', value: 'tvly-secret' },
          exa: { keyRef: 'EXA_API_KEY', value: '' },
        },
      }),
    ),
  )
  assert.equal(res.status, 200)
  const body = (await res.json()) as { ok: boolean }
  assert.equal(body.ok, true)
  assert.equal(harness.getConfig().defaultTimeout, 12000)
  assert.deepEqual(harness.getConfig().enginesOrder, ['tavily', 'bing'])
  assert.deepEqual(harness.setCalls, [
    { ref: 'TAVILY_API_KEY', value: 'tvly-secret' },
  ])
  assert.deepEqual(harness.unsetCalls, ['EXA_API_KEY'])
})

test('POST /api/cust-search/test-engine validates JSON body, engineId, and query', async () => {
  const harness = createHarness()
  const route = harness.routes.get('/api/cust-search/test-engine')
  assert.ok(route)

  const invalidBodies = [
    '{',
    'null',
    '[]',
    '"str"',
    JSON.stringify({ query: 'hello' }),
    JSON.stringify({ engineId: '   ', query: 'hello' }),
    JSON.stringify({ engineId: 'bing', query: '   ' }),
  ]
  for (const raw of invalidBodies) {
    const res = await route.fetch(jsonPost('/api/cust-search/test-engine', raw))
    assert.equal(res.status, 400, `expected 400 for body ${raw}`)
    const body = (await res.json()) as { ok: boolean; error: string }
    assert.equal(body.ok, false)
    assert.equal(typeof body.error, 'string')
    assert.ok(body.error.length > 0)
  }

  const notFound = await route.fetch(
    jsonPost(
      '/api/cust-search/test-engine',
      JSON.stringify({
        engineId: 'missing',
        query: 'hello',
      }),
    ),
  )
  assert.equal(notFound.status, 404)

  const valid = await route.fetch(
    jsonPost(
      '/api/cust-search/test-engine',
      JSON.stringify({
        engineId: 'bing',
        query: 'hello',
      }),
    ),
  )
  assert.equal(valid.status, 200)
  const validBody = (await valid.json()) as {
    ok: boolean
    data: { engineId: string; result?: { sources: Array<{ url: string }> } }
  }
  assert.equal(validBody.ok, true)
  assert.equal(validBody.data.engineId, 'bing')
  assert.equal(
    validBody.data.result?.sources[0]?.url,
    'https://example.com/?q=hello',
  )
})
