import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

// dsh-client-locale and dsh-client-ui-renderer source entrypoints import
// packages that are only devDependencies of those upstream packages and are
// not installed in this plugin workspace.
const STUB_MODULES = {
  '@deepseek-ai/dsh-client-ui-primitives/client':
    'export const IconChevronDownOutlineRegular = () => null; export const Menu = () => null;',
  '@deepseek-ai/dsh-client-store': 'export const defineStore = (spec) => spec;',
  'use-sync-external-store/shim/with-selector': [
    'import * as React from "react";',
    'export function useSyncExternalStoreWithSelector(subscribe, getSnapshot, getServerSnapshot, selector, isEqual) {',
    '  const prev = React.useRef({ has: false, val: undefined });',
    '  return React.useSyncExternalStore(subscribe, () => {',
    '    const next = selector(getSnapshot());',
    '    if (prev.current.has && isEqual && isEqual(prev.current.val, next)) return prev.current.val;',
    '    prev.current = { has: true, val: next };',
    '    return next;',
    '  }, getServerSnapshot ? () => selector(getServerSnapshot()) : undefined);',
    '}',
  ].join('\n'),
}

const fromRoot = (relativePath) =>
  fileURLToPath(new URL(relativePath, import.meta.url))

function stubUninstalledDshDeps() {
  return {
    name: 'stub-uninstalled-dsh-deps',
    resolveId(id) {
      if (id in STUB_MODULES) return `\0stub:${id}`
    },
    load(id) {
      if (id.startsWith('\0stub:')) {
        return STUB_MODULES[id.slice('\0stub:'.length)]
      }
    },
  }
}

export default defineConfig({
  plugins: [stubUninstalledDshDeps()],
  resolve: {
    alias: {
      '@deepseek-ai/dsh-client-ui-slots/client': fromRoot(
        './node_modules/@deepseek-ai/dsh-client-ui-slots/src/client/index.ts',
      ),
      '@deepseek-ai/dsh-client-ui-renderer/client': fromRoot(
        './node_modules/@deepseek-ai/dsh-client-ui-renderer/src/client/index.ts',
      ),
      '@deepseek-ai/dsh-client-locale/client': fromRoot(
        './node_modules/@deepseek-ai/dsh-client-locale/src/client/index.ts',
      ),
    },
  },
  test: {
    include: ['test/**/*.vitest.{ts,tsx}'],
  },
})
