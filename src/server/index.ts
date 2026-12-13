import type { Context } from '@deepseek-ai/cordis'
import type { CredentialRef } from '@deepseek-ai/dsh-credentials'
// Side-effect type imports: the cordis Context augmentations for `connection`
// and `storageDomain`.
import type {} from '@deepseek-ai/dsh-client-connection'
import type {} from '@deepseek-ai/dsh-storage-domain'
import { createConfigStore } from './config.ts'
import type { ConfigStore } from './config.ts'
import { custSearchDomainSpec } from './domain.ts'
import {
  buildEngineRegistry,
  selectedSearchProviderOf,
} from './engines/index.ts'
import { runEngine } from './engines/run.ts'
import { CustSearchProvider, CUST_SEARCH_PROVIDER_ID } from './provider.ts'
import { registerRoutes } from './routes.ts'

export const name = 'cust-search'
export const inject = ['web']

/**
 * Resolve one credential reference.
 *
 * The credentials seam is the only source, and it is enough: it already layers
 * the managed store over the process environment and `.env` files, and every
 * name that layering can hold matches its grammar (`/^[A-Za-z_][A-Za-z0-9_]*$/`
 * is exactly what a shell can export). The old bare `process.env` branch for
 * names outside that grammar was therefore unreachable for any reference a
 * user could actually configure, and it bypassed the managed store's
 * empty-means-absent rule. DSH 0.2.2 keeps the grammar and the layering
 * unchanged; the branch is gone rather than carried.
 *
 * @param ctx - context carrying `credentials`.
 * @param keyRef - the reference named by the engine configuration.
 * @returns the secret value, or undefined when nothing supplies one.
 */
async function resolveCredential(
  ctx: Context,
  keyRef?: string,
): Promise<string | undefined> {
  if (!keyRef) return undefined

  try {
    const resolved = await ctx
      .get('credentials')
      ?.resolve(keyRef as CredentialRef)
    if (resolved) return resolved.value
  } catch {}
  return undefined
}

export function apply(ctx: Context): void {
  const logger = ctx.logger

  const resolveApiKey = (keyRef?: string) => resolveCredential(ctx, keyRef)

  // The configuration lives in the `cust_search` storage domain. Opening is
  // asynchronous and must precede every read, so the provider and the settings
  // routes are registered from inside the resolved child context: a deployment
  // without the storage seam contributes neither, instead of serving an empty
  // configuration.
  ctx.inject(['storageDomain'], (storageCtx: Context) => {
    let disposed = false

    void storageCtx.storageDomain
      .open(custSearchDomainSpec)
      .then((domain) => {
        // The fiber may unload while the open is still in flight; close the
        // handle immediately instead of leaking it past the plugin's lifetime.
        if (disposed) {
          void domain.close()
          return
        }
        storageCtx.effect(
          () => () => domain.close(),
          'cust-search: storage domain',
        )
        start(storageCtx, createConfigStore(domain))
      })
      .catch((error: unknown) => {
        logger.error(
          `cust-search: could not open the cust_search storage domain: ${
            error instanceof Error ? error.message : String(error)
          }`,
        )
      })

    storageCtx.effect(
      () => () => {
        disposed = true
      },
      'cust-search: storage teardown guard',
    )
  })

  function start(runtimeCtx: Context, config: ConfigStore): void {
    // One engine set for the whole plugin: the adapters are stateless, so the
    // provider and the settings routes share the same instances.
    const engines = buildEngineRegistry(ctx.web)

    // Say so when the seam will not select this plugin. The official Web search
    // and fetch page writes the same `web.searchProvider` field the bundle patch
    // pins, and the profile layer outranks it, so a switch flipped there silently
    // takes this plugin out of the chain. A warning beats a search that quietly
    // runs through a different provider.
    const selected = selectedSearchProviderOf(ctx.web)
    if (selected !== undefined && selected !== CUST_SEARCH_PROVIDER_ID) {
      logger.warn(
        `cust-search: web.searchProvider is "${selected}", so this plugin will not receive searches. ` +
          'Set it back to "cust-search" (Plugin Manager > Web search and fetch, web.searchProvider in cordis.patch.yml, or DSH_WEB_SEARCH_PROVIDER) to re-enable the engine chain.',
      )
    }

    // HTTP routes live on DSH's shared `/api` channel, which admits a request
    // through the owner Peer (Host/Origin fence plus the browser or API cookie)
    // before dispatch. An exact route registered directly on the web server
    // under `/api` would shadow the shared prefix handler and skip that
    // admission, so the surface stays unregistered where Connection is absent.
    runtimeCtx.inject(['connection'], (sctx: Context) => {
      registerRoutes(sctx, { config, engines, resolveApiKey, logger })
    })

    // Register the search provider. Which provider the web seam selects is
    // composition's decision (`cordis.patch.yml` pins `searchProvider`), never a
    // registration-order or runtime-takeover side effect.
    ctx.web.registerSearchProvider(
      new CustSearchProvider({
        config,
        engines,
        resolveApiKey,
        run: (engine, storage, query, maxResults, signal) =>
          runEngine({
            engine,
            storage,
            query,
            maxResults,
            resolveApiKey,
            ...(signal === undefined ? {} : { signal }),
          }),
        logger,
      }),
    )
  }
}

export { CustSearchProvider, CUST_SEARCH_PROVIDER_ID }
export * from './engines/index.ts'
export * from './provider.ts'
export * from './config.ts'
export * from './domain.ts'
export * from './routes.ts'
