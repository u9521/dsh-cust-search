# dsh-cust-search

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![DSH Compatibility](https://img.shields.io/badge/DSH-%3E%3D0.3.0--rc.1-brightgreen.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![Node Version](https://img.shields.io/badge/Node-%5E24.22.3%20%7C%7C%20%3E%3D26.13.1-blue.svg)](https://nodejs.org/)

English | [中文](README.zh.md)

Custom Web Search plugin for DeepSeek Harness (DSH) WebUI. Searches through configured engines in order, automatically trying the next engine if one fails or times out.

---

## Core Features

- **Sequential Search**: Searches engines one by one in your configured order. If an engine encounters a network error, invalid key, or timeout, it automatically moves to the next enabled engine until it gets results.
- **11 Search Engines Supported**: Built-in support for official DeepSeek bridge, free search engines (Bing, DuckDuckGo, SearXNG), and AI search engines (Tavily, Exa, Firecrawl, Parallel, Perplexity, etc.).
- **Model-facing excerpts preserved**: DSH 0.2.2 split a source's text into a display `snippet` and a longer `summary` for the model. The plugin forwards both, so the official DeepSeek Search API's summaries reach `web_search` at their full length instead of being flattened to a 300-character snippet.
- **Readiness-aware tool visibility**: the provider implements the optional `ready()` hook, so a chain whose every enabled engine is missing its credential hides `web_search` rather than failing after the model calls it.

---

## Supported Search Engines

| Engine | ID | Type | Credential | Description |
| :--- | :--- | :--- | :--- | :--- |
| **DeepSeek Official** | `deepseek` | `Bridge` | Official plugin settings | Bridge to the official providers: `deepseek-search-api` (direct Search API) preferred, `deepseek-official` (Messages `web_search`) as fallback |
| **Bing** | `bing` | `Free` | None | Region/locale-driven web search |
| **DuckDuckGo** | `ddg` | `Free` | None | HTML primary channel with Lite fallback |
| **SearXNG** | `searxng` | `Free` | None | Rotates public instances or custom endpoints |
| **Tavily** | `tavily` | `Keyed` | `TAVILY_API_KEY` | High-quality API when keyed, shared channel when keyless |
| **AnySearch** | `anysearch` | `Free` | None | Keyless structured AI search |
| **Exa** | `exa` | `Keyed` | `EXA_API_KEY` | Neural search; REST when keyed, public MCP when keyless |
| **Keenable** | `keenable` | `Keyed` | `KEENABLE_API_KEY` | Real-time search; REST when keyed, free MCP when keyless |
| **Firecrawl** | `firecrawl` | `Keyed` | `FIRECRAWL_API_KEY` | Deep scraping; anonymous quota when keyless |
| **Parallel** | `parallel` | `Keyed` | `PARALLEL_API_KEY` | AI search; anonymous Streamable HTTP MCP when keyless |
| **Perplexity** | `perplexity` | `Keyed` | `PERPLEXITY_API_KEY` | Sonar generative search with source citations |

> The `deepseek` bridge reuses the official DeepSeek providers. DSH 0.2.2 ships two: `deepseek-search-api` (one direct Search API request, no model turn, takes a result count) and `deepseek-official` (a Messages turn with the native `web_search` server tool). The bridge prefers the direct API and falls back to Messages search, skipping a registered provider only while another one reports itself usable — with neither configured it still picks one, so the missing-key error names the key instead of claiming nothing is registered. `@deepseek-ai/dsh-web` exposes no public "provider by id" accessor, so the bridge reads the web runtime's provider registry directly (one adapter, `src/server/engines/deepseek.ts`) and degrades to "engine unavailable" if that internal shape changes.

---

## DSH Version Compatibility

| Plugin Version | Compatible DSH Version | Notes |
| :--- | :--- | :--- |
| **0.3.0 (Current)** | **`>= 0.3.0-rc.1`** | Bridges both official DeepSeek providers (`deepseek-search-api` preferred); forwards the model-facing `WebSearchSource.summary` and implements the optional `WebSearchProvider.ready()` hook so an all-keyless chain hides `web_search` instead of failing after the model picks it; declares `title`/`description` picker metadata so it lists by name in the official provider menu instead of by raw id; typed `ctx.slots`, `credentials.describe()` for key status, `dsh-error` `errorMessage()` formatting, and `ctx.storage.domain` for configuration; `cordis.patch.yml` pins `web.searchProvider` declaratively |

---

## Quick Install (Recommended / One-Line)

Install directly from the GitHub `dist` branch (pre-built by CI, no local compilation needed):

```sh
dsh plugin --profile web add github:u9521/dsh-cust-search#dist
```

Then **restart web** (`dsh web`) and **hard-refresh** your browser (Cmd+Shift+R or Ctrl+F5). The configuration page lives on the plugin's own card: **Plugins → Installed → `@local/dsh-cust-search`**.

### Upgrade

Pull the latest release using the `dsh plugin update` command:

```sh
dsh plugin --profile web update @local/dsh-cust-search
```

Then **restart web** and **hard-refresh** the browser.

---

## Storage & Configuration

Configuration is stored in an isolated user directory without modifying system settings:

- **Storage Path**: `~/.dsh/storages/cust_search.json` (a `ctx.storage.domain` unit: `{ "unit": {...}, "global": {...}, "tables": {} }`)
- **Schema Details**: For complete schema specifications and field definitions, see [Storage Schema Specification](docs/schema.md).

---

## Local Development & Manual Build

### Prerequisites

- **pnpm**: `npm install -g pnpm`
- **Node.js**: `^24.22.3 || >=26.13.1`

### 1. Clone & Build

```sh
git clone https://github.com/u9521/dsh-cust-search.git ~/.dsh/plugins/dsh-cust-search
cd ~/.dsh/plugins/dsh-cust-search
pnpm install
pnpm run build
```

### 2. Local Install

```sh
dsh plugin --profile web add ~/.dsh/plugins/dsh-cust-search
```

Then **restart web** (`dsh web`) and **hard-refresh** the browser.

### 3. Local Upgrade

Upgrading local sources only requires pulling the latest commit and rebuilding:

```sh
cd ~/.dsh/plugins/dsh-cust-search
git pull
pnpm run build
```

---

## Development Commands

| Command | Description |
| :--- | :--- |
| `pnpm run build` | Full build (`tsc` type check, then `lib/` bundles; fails if the host artifact inlined a package the host already provides) |
| `pnpm run check` | Type check only (`tsc --noEmit`) |
| `pnpm run lint` | Full lint check (ESLint + TypeScript + Prettier) |
| `pnpm run lint:fix` | Automatically fix ESLint rules and format code |
| `pnpm run fmt` | Format source and config files with Prettier |

---

## Uninstall

```sh
dsh plugin --profile web remove @local/dsh-cust-search
```

Restart web and hard-refresh the browser afterwards. If local sources are no longer needed:

```sh
rm -rf ~/.dsh/plugins/dsh-cust-search
```

---

## License

[MIT](LICENSE) © 2026 u9521
