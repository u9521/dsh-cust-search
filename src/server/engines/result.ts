import type { WebSearchResult, WebSearchSource } from '../../types.ts'

/**
 * What a usable search result is.
 *
 * Every adapter used to restate this: `uniqueSources()`, an `if (sources.length
 * === 0) throw`, a `truncated: false` literal, and — in some adapters only — a
 * 300-character snippet cap. The rule now lives here, once, so "empty means
 * failed" and "snippets are capped" are properties of the seam rather than
 * conventions an adapter might forget.
 *
 * @module @local/dsh-cust-search/server/engines/result
 */

/** Longest snippet a result may carry. */
export const SNIPPET_LIMIT = 300

/**
 * Longest `summary` this module forwards untouched.
 *
 * A summary is the model-facing excerpt, not the display one: DSH 0.2.2's seam
 * documents it as "longer excerpt suited to model reading; consumers bound its
 * length" and `dsh-tool-web` applies its own `searchSummaryMaxChars` cap (800
 * by default) on the way out. Capping it here at {@link SNIPPET_LIMIT} would
 * re-flatten the only field that carries more text than a snippet. This bound
 * exists solely so one runaway provider cannot hand the seam an unbounded
 * string; it is deliberately far above every consumer cap.
 */
export const SUMMARY_LIMIT = 4000

/**
 * An adapter failed in a way the user can act on.
 *
 * Distinguishing this from a transport failure lets the caller skip an engine
 * that needs a key while still reporting a real outage.
 */
export class EngineResultError extends Error {
  /** Which engine produced no usable result. */
  readonly engineId: string

  constructor(engineId: string, reason: string) {
    super(`${engineId}: ${reason}`)
    this.name = 'EngineResultError'
    this.engineId = engineId
  }
}

/**
 * Shape one adapter's raw rows into a result the seam can accept.
 *
 * @param engineId - the engine the rows came from, used in the failure message.
 * @param sources - raw rows; URLs are required, everything else is optional.
 * @param content - provider-generated answer text, when the adapter has one.
 * @returns a deduplicated, snippet-capped, non-empty result that keeps the
 *   provider's model-facing `summary` when it has one.
 * @throws {EngineResultError} when no row carries a URL.
 */
export function toResult(
  engineId: string,
  sources: readonly WebSearchSource[],
  content?: string,
): WebSearchResult {
  const seen = new Set<string>()
  const shaped: WebSearchSource[] = []

  for (const source of sources) {
    if (!source.url || seen.has(source.url)) continue
    seen.add(source.url)
    shaped.push({
      url: source.url,
      ...(source.title ? { title: source.title } : {}),
      ...(source.snippet
        ? { snippet: source.snippet.slice(0, SNIPPET_LIMIT) }
        : {}),
      ...(source.summary
        ? { summary: source.summary.slice(0, SUMMARY_LIMIT) }
        : {}),
      ...(source.publishedAt ? { publishedAt: source.publishedAt } : {}),
    })
  }

  if (shaped.length === 0) {
    throw new EngineResultError(engineId, 'returned no usable results')
  }

  return {
    ...(content ? { content } : {}),
    sources: shaped,
    truncated: false,
  }
}
