import type { Context } from '@deepseek-ai/cordis'
import { isCredentialRefName } from '@deepseek-ai/dsh-credentials'
import type { CredentialRef } from '@deepseek-ai/dsh-credentials'
import { errorMessage } from '@deepseek-ai/dsh-error'
// Side-effect type import: the cordis Context augmentation for `connection`.
import type {} from '@deepseek-ai/dsh-client-connection'
import type {
  EngineDefinition,
  EngineRegistry,
  GetConfigResponse,
  SetConfigRequest,
  TestEngineRequest,
} from '../types.ts'
import type { ConfigStore } from './config.ts'
import { runEngine } from './engines/run.ts'

export interface RouteOptions {
  /** The configuration the routes read and replace. */
  config: ConfigStore
  /** The engine set, built once by the plugin entry. */
  engines: EngineRegistry
  /** Credential resolver, already bound to its owning context. */
  resolveApiKey: (keyRef?: string) => Promise<string | undefined>
  /** Live read of the provider id `web.searchProvider` selects, when set. */
  getSelectedSearchProvider?: () => string | undefined
  logger?: {
    info(message: string, ...args: unknown[]): void
    warn(message: string, ...args: unknown[]): void
    error(message: string, ...args: unknown[]): void
    debug(message: string, ...args: unknown[]): void
  }
}

/**
 * JSON response for a browser caller.
 *
 * `no-store` is unconditional: every payload is live host state — the stored
 * config, whether a credential resolves, and per-engine test outcomes.
 */
function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

/**
 * Turn a handler into a route body.
 *
 * All three routes answer the same envelope: `{ ok: true, data }` or
 * `{ ok: false, error }` at status 500. That shape, and the same
 * error formatting used to be written out once per route.
 *
 * @param handler - the route's work.
 * @returns a fetch handler that answers 500 instead of rejecting.
 */
function route<T extends Request | undefined>(
  handler: (request: T) => Promise<Response>,
): (request: T) => Promise<Response> {
  return async (request: T) => {
    try {
      return await handler(request)
    } catch (error) {
      return json(
        {
          ok: false,
          error: errorMessage(error),
        },
        500,
      )
    }
  }
}

type JsonBodyResult<T> =
  { ok: true; data: T } | { ok: false; response: Response }

/**
 * Parse a JSON object request body, returning HTTP 400 on malformed JSON or
 * non-object payloads.
 */
async function parseJsonBody<T>(request: Request): Promise<JsonBodyResult<T>> {
  let raw: string
  try {
    raw = await request.text()
  } catch (error) {
    return {
      ok: false,
      response: json(
        {
          ok: false,
          error: `Failed to read request body: ${errorMessage(error)}`,
        },
        400,
      ),
    }
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return {
      ok: false,
      response: json({ ok: false, error: 'Invalid JSON body' }, 400),
    }
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    return {
      ok: false,
      response: json(
        { ok: false, error: 'Request body must be a JSON object' },
        400,
      ),
    }
  }

  return { ok: true, data: parsed as T }
}

/**
 * Classify where one credential reference is supplied from.
 *
 * `credentials.describe()` is the seam's own answer: it reports `configured`
 * and the winning layer (`file` for the managed store, `env` for the process
 * environment, `project-env`/`user-env` for `.env` files). The settings page
 * only distinguishes "stored through this page" from "supplied by the
 * environment", so the layers collapse onto two labels.
 *
 * @param ctx - context carrying `credentials`.
 * @param keyRef - the reference named by the engine configuration.
 * @returns whether a value is available, and which of the two surfaces supplies it.
 */
async function describeKey(
  ctx: Context,
  keyRef: string,
): Promise<{ hasKey: boolean; keySource: 'credentials' | 'env' | 'none' }> {
  // Outside the grammar there is no reference to look up, and the seam throws
  // rather than answering.
  if (!isCredentialRefName(keyRef)) {
    return { hasKey: false, keySource: 'none' }
  }

  const info = await ctx.credentials.describe(keyRef as CredentialRef)
  if (!info.configured) return { hasKey: false, keySource: 'none' }
  const layer = info.source ?? 'file'
  return {
    hasKey: true,
    keySource: layer === 'file' ? 'credentials' : 'env',
  }
}

/**
 * Register the settings/test HTTP surface on DSH's shared `/api` channel.
 *
 * Registration goes through `connection.fetch` rather than
 * `webServer.register({ kind: 'exact' })` on purpose. The webserver resolves
 * its exact table before the `/api` prefix table, so an exact route under
 * `/api/...` would be served without ever reaching Connection — skipping the
 * Host/Origin fence and the browser-session cookie check. Routes on the shared
 * channel are dispatched only after `connection.admit()` accepts the request as
 * an owner Peer, so authentication is structural rather than per-handler.
 *
 * @param ctx - the host plugin context carrying `connection`.
 * @param options - credential resolver, live web runtime, and logger.
 */
export function registerRoutes(ctx: Context, options: RouteOptions): void {
  const connection = ctx.connection

  connection.fetch.register({
    path: '/api/cust-search/get-config',
    methods: ['GET'],
    requestBody: 'buffered',
    fetch: route(async () => {
      const config = options.config.read()
      const rawDefs = options.engines.definitions()

      const definitions: EngineDefinition[] = []
      for (const def of rawDefs) {
        const engineConfig = config.engineConfigs[def.id] ?? {}
        const keyRef =
          (engineConfig.keyRef as string | undefined) || def.defaultKeyRef

        const key = keyRef
          ? await describeKey(ctx, keyRef)
          : { hasKey: false, keySource: 'none' as const }

        definitions.push({
          ...def,
          ...key,
        })
      }

      const selectedSearchProvider = options.getSelectedSearchProvider?.()
      const body: GetConfigResponse = {
        config,
        definitions,
        ...(selectedSearchProvider === undefined
          ? {}
          : { selectedSearchProvider }),
      }
      return json({ ok: true, data: body })
    }),
  })

  connection.fetch.register({
    path: '/api/cust-search/set-config',
    methods: ['POST'],
    requestBody: 'buffered',
    fetch: route(async (request) => {
      const parsed = await parseJsonBody<SetConfigRequest>(request)
      if (!parsed.ok) return parsed.response
      const payload = parsed.data

      const current = options.config.read()

      const defaultTimeout =
        payload.defaultTimeout === undefined
          ? current.defaultTimeout
          : payload.defaultTimeout
      if (
        typeof defaultTimeout !== 'number' ||
        !Number.isFinite(defaultTimeout) ||
        defaultTimeout <= 0
      ) {
        return json(
          { ok: false, error: 'defaultTimeout must be a positive number' },
          400,
        )
      }

      const enginesOrder =
        payload.enginesOrder === undefined
          ? current.enginesOrder
          : payload.enginesOrder
      if (
        !Array.isArray(enginesOrder) ||
        enginesOrder.some((id) => typeof id !== 'string')
      ) {
        return json(
          { ok: false, error: 'enginesOrder must be an array of engine ids' },
          400,
        )
      }

      const engineConfigs =
        payload.engineConfigs === undefined
          ? current.engineConfigs
          : payload.engineConfigs
      if (
        typeof engineConfigs !== 'object' ||
        engineConfigs === null ||
        Array.isArray(engineConfigs) ||
        Object.values(engineConfigs).some(
          (config) =>
            typeof config !== 'object' ||
            config === null ||
            Array.isArray(config),
        )
      ) {
        return json(
          { ok: false, error: 'engineConfigs must be an object' },
          400,
        )
      }

      const keyUpdates = payload.keyUpdates
      if (keyUpdates !== undefined) {
        if (
          typeof keyUpdates !== 'object' ||
          keyUpdates === null ||
          Array.isArray(keyUpdates)
        ) {
          return json({ ok: false, error: 'keyUpdates must be an object' }, 400)
        }
        const updates = Object.values(keyUpdates)
        // Validate every reference before writing anything, so an invalid entry
        // cannot leave a half-applied credential change behind.
        for (const update of updates) {
          if (
            !update ||
            typeof update.keyRef !== 'string' ||
            typeof update.value !== 'string' ||
            !isCredentialRefName(update.keyRef.trim())
          ) {
            return json(
              {
                ok: false,
                error:
                  'keyUpdates keyRef must be a valid credential reference name',
              },
              400,
            )
          }
        }
        for (const update of updates) {
          const ref = update.keyRef.trim() as CredentialRef
          if (
            typeof update.value === 'string' &&
            update.value.trim().length > 0
          ) {
            await ctx.credentials.set(ref, update.value.trim())
          } else if (update.value === '') {
            await ctx.credentials.unset(ref)
          }
        }
      }

      await options.config.write({
        defaultTimeout,
        enginesOrder,
        engineConfigs,
      })
      return json({ ok: true })
    }),
  })

  connection.fetch.register({
    path: '/api/cust-search/test-engine',
    methods: ['POST'],
    requestBody: 'buffered',
    fetch: route(async (request) => {
      const parsed = await parseJsonBody<TestEngineRequest>(request)
      if (!parsed.ok) return parsed.response
      const {
        engineId,
        query,
        maxResults = 5,
        engineConfig: overrideConfig,
        tempApiKey,
      } = parsed.data

      if (
        typeof engineId !== 'string' ||
        engineId.trim().length === 0 ||
        typeof query !== 'string' ||
        query.trim().length === 0
      ) {
        return json(
          {
            ok: false,
            error: 'engineId and non-empty query are required',
          },
          400,
        )
      }

      const engine = options.engines.get(engineId)
      if (!engine) {
        return json(
          {
            ok: false,
            error: `Search engine "${engineId}" not found`,
          },
          404,
        )
      }

      const storage = options.config.read()
      const outcome = await runEngine({
        engine,
        storage,
        query: query.trim(),
        maxResults,
        resolveApiKey: options.resolveApiKey,
        ...(overrideConfig === undefined
          ? {}
          : { engineConfigOverride: overrideConfig }),
        ...(tempApiKey === undefined ? {} : { overrideApiKey: tempApiKey }),
        signal: request.signal,
      })

      return json({
        ok: outcome.ok,
        data: {
          engineId,
          durationMs: outcome.durationMs,
          ...(outcome.result === undefined ? {} : { result: outcome.result }),
          ...(outcome.error === undefined ? {} : { error: outcome.error }),
          ...(outcome.timedOut ? { timedOut: true } : {}),
        },
      })
    }),
  })
}
