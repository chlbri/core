import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite-plus';

const ROOT = dirname(fileURLToPath(import.meta.url));
const CORE = resolve(ROOT, '../../core/src');

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: {
      '#core': CORE,
      '#utils': resolve(CORE, 'globals/utils'),
      '#features': resolve(CORE, 'features'),
      '#scripts': resolve(CORE, 'scripts'),
      '#types': resolve(CORE, 'globals/types.ts'),
      '#codebase': resolve(ROOT, '../../core/.codebase.json'),
    },
  },

  test: {
    bail: 35,
    maxConcurrency: 10,
    passWithNoTests: true,
    slowTestThreshold: 3000,
    globals: true,
    logHeapUsage: true,
    name: '@bemedev/core-tests',
    env: { NODE_ENV: 'test' },
    typecheck: { enabled: true, ignoreSourceErrors: true },
  },
});
