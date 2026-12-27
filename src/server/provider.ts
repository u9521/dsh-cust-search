import { WebError } from '@deepseek-ai/dsh-web'
import type { LocalizedText } from '@deepseek-ai/dsh-package-manifest'
import type {
  CustSearchStorage,
  EngineContext,
  EngineRegistry,
  SearchEngine,
  WebSearchProvider,
  WebSearchRequest,
  WebSearchResult,
} from '../types.ts'
import type { ConfigStore } from './config.ts'
import { engineChainReady } from './engines/index.ts'

export const CUST_SEARCH_PROVIDER_ID = 'cust-search'

export interface ProviderOptions {
  /** The configuration this provider reads on every search. */
  config: ConfigStore
  /** The engine set, built once and shared with the settings routes. */
  engines: EngineRegistry
  /** Credential resolver, already bound to its owning context. */
  resolveApiKey: EngineContext['resolveApiKey']
  /**
   * Run one engine. Injected so the provider owns policy (which engine, in what
   * order) while the runner owns mechanics (budget, outcome shape).
   */
  run: (
    engine: SearchEngine,
    storage: CustSearchStorage,
    query: string,
    maxResults: number,
    llmProvider: string | undefined,
    signal?: AbortSignal,
  ) => Promise<{ ok: boolean; result?: WebSearchResult; error?: string }>
  logger?: {
    info(message: string, ...args: unknown[]): void
    warn(message: string, ...args: unknown[]): void
    error(message: string, ...args: unknown[]): void
    debug(message: string, ...args: unknown[]): void
  }
}

/**
 * The search provider the web seam selects.
 *
 * Its whole job is policy: walk the configured engine order and stop at the
 * first engine that returns a usable result. Mechanics live in `runEngine`, so
 * this module never touches a timer or an `AbortController`.
 */
export class CustSearchProvider implements WebSearchProvider {
  readonly id = CUST_SEARCH_PROVIDER_ID

  /**
   * Display name in the Web search provider menu.
   *
   * DSH 0.2.2 added `title`/`description` to `WebSearchProvider` and
   * `listProviders()` now feeds the official settings page's provider menus
   * (`ctx.remote.web.listProviders()`); before that the menu could only show
   * the registered id. Without these two fields this plugin would appear there
   * as the bare string "cust-search" with no explanation of what it is.
   */
  readonly title = 'Custom Web Search'

  /**
   * Picker blurb: what the chain is, and — the part a user needs — that its
   * engines and keys are configured here rather than on the official page.
   *
   * The settings page appends its own "configure this provider in its own
   * plugin settings" hint for plugin-registered providers, so this text covers
   * the chain's behavior instead of repeating that instruction. Translations
   * are keyed by lowercase language id with a required `en` entry, and the page
   * resolves them through `ctx.locale.resolveText`.
   */
  readonly description: LocalizedText = {
    en: "Runs your configured engines in order and returns the first usable result. Configure the engines, their order, and their keys on this plugin's own card.",
    zh: '按你配置的顺序逐个尝试引擎，返回第一个可用的结果。引擎、顺序与密钥都在本插件自己的卡片中配置。',
  }

  private readonly options: ProviderOptions

  constructor(options: ProviderOptions) {
    this.options = options
  }

  available(): boolean {
    return true
  }

  /**
   * Whether the chain could authenticate a search for this chat route.
   *
   * DSH 0.2.2 asks this before it advertises `web_search`, so a chain whose
   * every configured engine is missing its credential hides the tool instead of
   * failing after the model picks it. The chain is a fallback list, so one
   * usable engine is enough — {@link engineChainReady} owns that rule.
   *
   * Configuration only: nothing here makes a network call, and an unreadable
   * credential store answers "not ready" rather than throwing into the seam.
   *
   * @param llmProvider - the chat route of the model request, when known.
   * @returns whether at least one configured engine could send a search.
   */
  async ready(llmProvider: string | undefined): Promise<boolean> {
    const storage = this.options.config.read()
    try {
      return await engineChainReady(
        this.options.engines,
        storage,
        this.options.resolveApiKey,
        llmProvider,
      )
    } catch (error) {
      this.options.logger?.warn?.(
        `cust-search: readiness check failed (${
          error instanceof Error ? error.message : String(error)
        }), reporting not ready`,
      )
      return false
    }
  }

  async search(
    request: WebSearchRequest,
    signal?: AbortSignal,
  ): Promise<WebSearchResult> {
    if (
      !request ||
      typeof request.query !== 'string' ||
      request.query.trim().length === 0
    ) {
      throw new WebError(
        'Query is required for web search',
        'WEB_PROVIDER_ERROR',
      )
    }

    const storage = this.options.config.read()
    const order = storage.enginesOrder
    if (order.length === 0) {
      throw new WebError(
        'No search engines are enabled for cust-search. Enable at least one engine in the Custom Web Search settings.',
        'WEB_PROVIDER_ERROR',
      )
    }
    const maxResults = request.maxResults ?? 5
    const failures: string[] = []

    for (const engineId of order) {
      if (signal?.aborted) {
        throw new WebError('Search request aborted', 'WEB_ABORTED')
      }

      const engine = this.options.engines.get(engineId)
      if (!engine) {
        this.options.logger?.warn?.(
          `cust-search: unknown engine "${engineId}", skipping`,
        )
        continue
      }

      const outcome = await this.options.run(
        engine,
        storage,
        request.query,
        maxResults,
        request.llmProvider,
        signal,
      )

      if (outcome.ok && outcome.result) return outcome.result

      const detail = outcome.error ?? 'returned no usable results'
      failures.push(`${engineId}: ${detail}`)
      this.options.logger?.warn?.(
        `cust-search: engine "${engineId}" failed (${detail}), trying next engine`,
      )
    }

    throw new WebError(
      `All configured search engines failed (${failures.join('; ') || 'no usable engines'}).`,
      'WEB_PROVIDER_ERROR',
    )
  }
}
