import type {
  CustSearchStorage,
  EngineContext,
  EngineRegistry,
  SearchEngine,
} from '../../types.ts'
import { DEFAULT_STORAGE } from '../domain.ts'
import { DeepSeekBridgeEngine, officialProviderOf } from './deepseek.ts'
import { BingSearchEngine } from './bing.ts'
import { DuckDuckGoSearchEngine } from './duckduckgo.ts'
import { SearxngSearchEngine } from './searxng.ts'
import { TavilySearchEngine } from './tavily.ts'
import { AnysearchSearchEngine } from './anysearch.ts'
import { ExaSearchEngine } from './exa.ts'
import { KeenableSearchEngine } from './keenable.ts'
import { FirecrawlSearchEngine } from './firecrawl.ts'
import { ParallelSearchEngine } from './parallel.ts'
import { PerplexitySearchEngine } from './perplexity.ts'

export * from './base.ts'
export * from './deadline.ts'
export * from './request.ts'
export * from './result.ts'
export * from './run.ts'
export * from './deepseek.ts'
export * from './bing.ts'
export * from './duckduckgo.ts'
export * from './searxng.ts'
export * from './tavily.ts'
export * from './anysearch.ts'
export * from './exa.ts'
export * from './keenable.ts'
export * from './firecrawl.ts'
export * from './parallel.ts'
export * from './perplexity.ts'

/**
 * Build the engine registry.
 *
 * The adapters are stateless, so one instance serves every request; callers
 * build the registry once and keep it. It used to be rebuilt per HTTP request
 * just to read each adapter's `id`.
 *
 * @param web - the `ctx.web` service, read only by the DeepSeek bridge.
 * @returns the registry.
 */
/**
 * Whether one engine could authenticate a search right now.
 *
 * Readiness is answered by the adapter, never inferred from the presence of a
 * `defaultKeyRef`. That distinction is the whole point: five of the six keyed
 * engines fall back to a keyless channel when the credential is absent (Exa and
 * Keenable to public MCP, Tavily, Firecrawl, and Parallel to their shared
 * endpoints), so a missing key does not make them unusable. Only Perplexity
 * hard-requires one, and only Perplexity therefore implements `ready()`.
 *
 * An adapter without `ready()` is ready, which is also the seam's own rule for
 * a provider that omits the hook.
 *
 * @param engine - the engine to ask.
 * @param ctx - its configuration and the plugin-wide credential resolver.
 * @param llmProvider - the chat route of the model request, when known.
 * @returns whether this engine could send a search.
 */
async function engineReady(
  engine: SearchEngine,
  ctx: EngineContext,
  llmProvider: string | undefined,
): Promise<boolean> {
  if (!engine.ready) return true
  return await engine.ready(ctx, llmProvider)
}

/**
 * Whether the configured chain could answer at all.
 *
 * The chain is a fallback list, so its readiness is a disjunction: one engine
 * that can send a search makes the whole provider ready. Reporting not-ready
 * therefore means every configured engine is missing its credential, which is
 * exactly the case where the seam should hide `web_search` instead of letting
 * the model call a tool that is certain to fail.
 *
 * @param engines - the registry to walk.
 * @param storage - the stored configuration, for the order and each keyRef.
 * @param resolveApiKey - the plugin-wide credential resolver.
 * @param llmProvider - the chat route of the model request, when known.
 * @returns whether at least one configured engine could send a search.
 */
export async function engineChainReady(
  engines: EngineRegistry,
  storage: CustSearchStorage,
  resolveApiKey: EngineContext['resolveApiKey'],
  llmProvider: string | undefined,
): Promise<boolean> {
  const order =
    storage.enginesOrder.length > 0
      ? storage.enginesOrder
      : DEFAULT_STORAGE.enginesOrder

  for (const engineId of order) {
    const engine = engines.get(engineId)
    if (!engine) continue
    const ctx: EngineContext = {
      engineConfig: storage.engineConfigs[engineId] ?? {},
      resolveApiKey,
    }
    if (await engineReady(engine, ctx, llmProvider)) return true
  }
  return false
}

export function buildEngineRegistry(web?: unknown): EngineRegistry {
  const engines: SearchEngine[] = [
    new DeepSeekBridgeEngine(() => officialProviderOf(web)),
    new BingSearchEngine(),
    new DuckDuckGoSearchEngine(),
    new SearxngSearchEngine(),
    new TavilySearchEngine(),
    new AnysearchSearchEngine(),
    new ExaSearchEngine(),
    new KeenableSearchEngine(),
    new FirecrawlSearchEngine(),
    new ParallelSearchEngine(),
    new PerplexitySearchEngine(),
  ]
  const byId = new Map(engines.map((engine) => [engine.id, engine]))

  return {
    get: (id) => byId.get(id),
    all: () => engines,
    definitions: () =>
      engines.map((engine) => ({
        id: engine.id,
        type: engine.type,
        ...(engine.defaultKeyRef
          ? { defaultKeyRef: engine.defaultKeyRef }
          : {}),
      })),
  }
}
