/**
 * English copy for the custom web-search settings page.
 *
 * Flat dictionary: the key is the whole dotted path, matching the
 * `cust-search` locale namespace. `en` is the single source of truth for the
 * key union; `zh` must cover every key.
 */
export const en = {
  'page.regionLabel': 'Custom web search settings',
  'page.summary':
    'Multi-engine web search chain with priority ordering, credentials, and live testing.',
  'page.summaryEnabled': 'Enabled',
  'page.summaryTimeout': 'Default timeout',
  'page.refresh': 'Refresh',
  'page.refreshing': 'Refreshing…',
  'page.refreshDone': 'Refreshed search configuration',
  'page.refreshStatusOnly':
    'Refreshed credential status and provider state without overwriting unsaved drafts',
  'page.refreshFailed': 'Refresh failed: {error}',
  'page.loading': 'Loading search configuration…',
  'page.loadFailedTitle': 'Unable to load search configuration',
  'page.retry': 'Retry',
  'page.close': 'Close',
  'page.providerOverrideTitle': 'Another search provider is currently active',
  'page.providerOverrideDesc':
    'The host web.searchProvider setting is currently set to "{provider}", so this plugin will not handle web searches yet. Switch web.searchProvider back to "cust-search" (or remove the override) to activate this engine chain.',
  'error.unauthorized':
    'Browser session is not authenticated or has expired. Reopen the token link printed when dsh web started.',
  'error.forbidden':
    'Request rejected by the DSH Host/Origin check. When reaching this deployment from a non-loopback address, add it to client-connection trustedHosts.',
  'tabs.label': 'Custom search sections',
  'tabs.config': 'Engine Config',
  'tabs.test': 'Test Search',

  'config.defaultTimeoutLabel': 'Default timeout',
  'config.defaultTimeoutAria': 'Global default timeout in milliseconds',
  'config.defaultTimeoutInvalid': 'Enter a positive integer in milliseconds.',
  'config.changeBarLabel': 'Unsaved configuration changes',
  'config.unsavedChanges': 'Unsaved changes. Save configuration to apply.',
  'config.unsavedWithClearedOnly':
    'Marked to clear credentials for {names}. Save configuration to apply.',
  'config.unsavedWithClearedAndOther':
    'Unsaved changes (clearing credentials for {names}). Save configuration to apply.',
  'config.discard': 'Discard Changes',
  'config.save': 'Save Config',
  'config.saving': 'Saving…',
  'config.saveSuccess': 'Saved search configuration',
  'config.saveSuccessWithCleared':
    'Saved configuration and cleared {count} credential(s)',
  'config.saveFailedTitle': 'Failed to save configuration',
  'config.enabledListTitle': 'Enabled Chain',
  'config.enabledListDesc':
    'Drag rows or use the move buttons to adjust fallback priority.',
  'config.disabledListTitle': 'Disabled Engines',
  'config.disabledListDesc':
    'Configure credentials or options first, then toggle an engine on to append it to the chain.',
  'config.colOrder': 'Order',
  'config.colEngine': 'Engine',

  'config.colActions': 'Actions',
  'config.emptyChainTitle': 'No search engines enabled',
  'config.emptyChainDesc':
    'Enable at least one engine from the disabled list below to handle web searches.',
  'config.timeoutInherit': '{ms} ms (global)',
  'config.timeoutCustom': '{ms} ms',
  'config.keyNotApplicable': 'No key needed',
  'config.keyBridgeHint': 'Official settings',
  'config.keyConfigured': 'Credentials',
  'config.keyEnv': 'Env var',
  'config.keyMissing': 'Not set',
  'config.keyMarkedClear': 'Clearing on save',
  'config.keyDraftSet': 'New key pending',
  'config.toggleEnable': 'Enable {name}',
  'config.toggleDisable': 'Disable {name}',
  'config.dragHandle': 'Drag to reorder {name}',
  'config.moveUp': 'Move {name} up',
  'config.moveDown': 'Move {name} down',
  'config.configure': 'Configure',
  'config.collapse': 'Collapse',
  'config.dropHere': 'Drop here',
  'config.movingEngine': 'Moving: {name}',
  'config.detailTimeoutLabel': 'Custom timeout (ms)',
  'config.detailTimeoutPlaceholder': 'Inherit global ({timeout} ms)',
  'config.detailTimeoutInvalid':
    'Enter a positive integer, or leave empty to inherit the global timeout.',
  'config.detailKeyRefLabel': 'Credential reference (KeyRef)',
  'config.detailApiKeyLabel': 'API Key',
  'config.detailApiKeyPlaceholderConfigured':
    'Configured (enter a new key to overwrite)',
  'config.detailApiKeyPlaceholderEmpty': 'Enter API Key',
  'config.detailApiKeyPlaceholderClearing':
    'Marked for removal (applies on save)',
  'config.clearKey': 'Clear Key',
  'config.undoClearKey': 'Undo Clear',
  'config.detailMarketLabel': 'Search market',
  'config.detailSearxngLabel': 'Custom SearXNG instances',
  'config.detailSearxngHint':
    'Comma-separated URLs. Leave empty to use public defaults.',
  'config.detailSearxngPlaceholder': 'https://searx.be, https://priv.au',
  'market.zh-CN': 'zh-CN (Simplified Chinese)',
  'market.zh-TW': 'zh-TW (Traditional Chinese)',
  'market.en-US': 'en-US (English US)',
  'market.en-GB': 'en-GB (English UK)',
  'market.ja-JP': 'ja-JP (Japanese)',
  'market.ru-RU': 'ru-RU (Russian)',
  'market.de-DE': 'de-DE (German)',
  'market.fr-FR': 'fr-FR (French)',
  'confirm.clearTitle': 'Save and clear stored credentials?',
  'confirm.clearDesc':
    'Saving will remove the following KeyRef entries from the credentials store.',
  'confirm.clearSafety':
    'Only credentials saved by this plugin in the DSH credentials store will be removed. Environment variables and .env files are not modified.',
  'confirm.clearCancel': 'Cancel',
  'confirm.clearConfirm': 'Save and Clear Keys',
  'confirm.clearClose': 'Close dialog',
  'badge.bridge': 'Official Bridge',
  'badge.keyed': 'Keyed',
  'badge.free': 'Keyless',
  'test.searchPlaceholder': 'Enter search keywords…',
  'test.searchClear': 'Clear query',
  'test.searchBtn': 'Test Search',
  'test.cancelBtn': 'Cancel Test',
  'test.draftHint':
    'Testing uses your current unsaved configuration and API key drafts.',
  'test.noEnabledTitle': 'No search engines enabled',
  'test.noEnabledDesc':
    'Enable at least one engine in Engine Config before running a test search.',
  'test.goToConfig': 'Go to Engine Config',
  'test.idleTitle': 'Ready to test enabled engines',
  'test.idleDesc':
    'Enter keywords and click Test Search to probe all enabled engines concurrently in priority order.',
  'test.summaryText':
    'Tested {total}: {success} with results, {empty} empty, {failed} failed',
  'test.expandAll': 'Expand All',
  'test.collapseAll': 'Collapse All',
  'test.colOrder': 'Order',
  'test.colEngine': 'Engine',

  'test.colActions': 'Actions',
  'test.statusPending': 'Pending',
  'test.statusSearching': 'Searching…',
  'test.statusSuccess': '{count} results',
  'test.statusEmpty': '0 results',
  'test.statusFailed': 'Failed',
  'test.retry': 'Retry',
  'test.expand': 'Expand',
  'test.collapse': 'Collapse',
  'test.noResults': 'No matching web results returned.',
  'test.unknownError': 'Request failed',
  'test.timeout': 'Request timed out',
  'test.expandText': 'Show full text',
  'test.collapseText': 'Show less',
  'test.snippetLabel': 'Display snippet',
  'engines.deepseek.name': 'DeepSeek Official',
  'engines.deepseek.description':
    'Bridge to the official DeepSeek search providers, preferring the direct Search API and falling back to Messages web_search. Configure the key and endpoint in the official Web search and fetch settings.',
  'engines.bing.name': 'Bing Search',
  'engines.bing.description':
    'Microsoft Bing web search with locale and market support.',
  'engines.ddg.name': 'DuckDuckGo',
  'engines.ddg.description':
    'Privacy web search with automatic HTML/Lite fallback.',
  'engines.searxng.name': 'SearXNG',
  'engines.searxng.description':
    'Meta-search engine rotating public and custom instances.',
  'engines.tavily.name': 'Tavily Search',
  'engines.tavily.description':
    'AI search optimized for LLMs with custom KeyRef or keyless access.',
  'engines.anysearch.name': 'AnySearch',
  'engines.anysearch.description': 'Keyless structured AI search endpoint.',
  'engines.exa.name': 'Exa Search',
  'engines.exa.description':
    'Neural semantic search with custom KeyRef or public MCP access.',
  'engines.keenable.name': 'Keenable Search',
  'engines.keenable.description':
    'Realtime web retrieval with custom KeyRef, falling back to keyless MCP quota.',
  'engines.firecrawl.name': 'Firecrawl Search',
  'engines.firecrawl.description':
    'AI-oriented web search and scraping with custom KeyRef or keyless quota.',
  'engines.parallel.name': 'Parallel Search',
  'engines.parallel.description':
    'Parallel.ai natural-language objective search with custom KeyRef, falling back to free MCP without a key.',
  'engines.perplexity.name': 'Perplexity Search',
  'engines.perplexity.description':
    'Perplexity Sonar retrieval returning a cited generated answer; requires an API Key.',
} as const

/** Dictionary key union of the `cust-search` locale namespace. */
export type CustSearchLocaleKey = keyof typeof en
