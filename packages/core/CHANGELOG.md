## CHANGELOG

<br/>
<br/>

<details>
<summary>

## **[2.1.0] - 04/12/2026** => _12:23_

</summary>

- Add: `expandFn.typed` and the `GetObject`, `TypedArgs`, `ExpandFn_F` utility types
  to build typed cast helpers
- Add: Exported `OnlyFn` and `EmptyO` utility types
- Add: Dedicated `packages/__tests__/core` workspace package covering every runtime
  helper, inner function and type-level helper of the library
- Docs: Document the test package and the public utility exports in the README
- Refactor: Include `package.json` in the published `files` and add `size-limit`
  budgets
- Refactor: Add `publish:first` and `p-q` scripts
- <u>Tests: **_4,511 passing_** (584 files, 100% module reachability)</u>

</details>

<br/>

<details>
<summary>

## **[2.0.0] - 25/11/2026** => _12:32_

</summary>

- Docs: Add comprehensive JSDoc across the public API, utility types, casts, typings
  and CLI helpers
- Refactor: Migrate build, test and lint tooling to `vite-plus` with a single unified
  configuration
- Refactor: Replace `vitest-extended` with `@bemedev/dev-utils` helpers in the test
  suite
- Refactor: Remove the legacy `oxfmt`, `oxlint`, `rolldown` and `vitest`
  configuration files
- Update: Dependency `@types/node` to the latest version
- Update: Documentation and skill definitions for the new release workflow
- <u>Tests: **_28 passing_** (6 files)</u>

</details>

<br/>

<details>
<summary>

## **[1.5.0] - 02/07/2026** => _08:40_

</summary>

- Update: Dependency `@bemedev/codebase` to `^2.8.0`
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[1.4.0] - 02/07/2026** => _02:10_

</summary>

- Remove: Root documentation symlinks, replacing them with local files
- Refactor: Move `LICENSE` file to local package directory
- Update: Clean up `"files"` field in `package.json` to include only `"lib"`
- Update: Simplify `"repository"` URL and add `"homepage"` URL in `package.json`
- Update: Dependency `@bemedev/codebase` to `^2.7.0`
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[1.2.0] - 02/07/2026** => _01:35_

</summary>

- Update: Dependency `@bemedev/codebase` to `^2.6.0`
- Update: DevDependency `rolldown` to `1.1.4`
- Update: DevDependency `@types/node` to `^26.1.0`
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[1.1.0] - 01/07/2026** => _15:56_

</summary>

- Update: Dependency `@bemedev/codebase` to `^2.3.0`
- Update: DevDependency `oxfmt` to `^0.57.0`
- Update: DevDependency `oxlint` to `^1.72.0`
- Update: DevDependency `prettier` to `3.9.4`
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[1.0.0] - 28/06/2026** => _22:25_

</summary>

- Remove: Feature module exports (`./features`) from the main entrypoint (only export
  `#scripts/functions` and `#utils/index`)
- Add: `lift` subcommand to the CLI and export `lift` function for codebase analysis
  lifting
- Add: `softInit` subcommand to the CLI and export `softInit` function for codebase
  analysis
- Add: `add`, `remove`, `destroy`, and `init` CLI subcommands and export their
  corresponding JS functions
- Refactor: Reorganize feature modules into the monorepo structure
- Refactor: Clean up commented-out types and unused declarations in feature modules
- Refactor: CLI commands by removing `--json` option from the `init` command
- Remove: Auto-generated codebase configuration and cleanup old layout files
- Update: Dependency `@bemedev/codebase` to `^2.1.0`
- Update: Dependency `valibot` to `1.4.2`
- Update: DevDependency `prettier` to `3.9.1`
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.5.0] - 03/05/2026** => _00:00_

</summary>

- Remove script `config:vitest` et simplification de `upgrade` / `upgrade:fast`
  (suppression de l'appel `config:vitest`)
- Update `vitest` : ^3.2.4 → ^4.1.5 (version majeure)
- Update `@vitest/coverage-v8` : ^3.2.4 → ^4.1.5 (version majeure)
- Update `@vitest/ui` : 3.2.4 → 4.1.5 (version majeure)
- Update `ts-morph` : 27.0.2 → 28.0.0 (version majeure)
- Update `@bemedev/dev-utils` : ^0.5.2 → ^0.6.6
- Update `@typescript-eslint/eslint-plugin` et `parser` : 8.58.0 → 8.59.1
- Update `eslint` : 10.2.0 → 10.3.0
- Update `globals` : 17.4.0 → 17.6.0
- Update `oxfmt` : ^0.43.0 → ^0.47.0
- Update `oxlint` : ^1.58.0 → ^1.62.0
- Update `prettier` : 3.8.1 → 3.8.3
- Update `rolldown` : 1.0.0-rc.13 → 1.0.0-rc.18
- Update `typescript` : ^6.0.2 → ^6.0.3
- Update `size-limit` : ^12.0.1 → ^12.1.0
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.4.4] - 06/04/2026** => _11:45_

</summary>

- Update `scripts/functions/add` et `scripts/functions/remove` : utilisation de
  `toArray.typed` à la place de `toArray` pour un typage strict des fichiers
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.4.2] - 06/04/2026** => _11:30_

</summary>

- Refactor `arrays/castings/toArray` : utilisation de `expandFn` et du type `SoA`,
  ajout d'une variante `typed` fortement typée
- Fix import dans `functions/types` : remplacement de l'import externe
  `@bemedev/vitest-extended` par le chemin local `#types`
- Refactor `functions/types` : reformatage des types `Fn`, `_Requirify`, `Parts`,
  `TypeFromTimeouts` pour une meilleure lisibilité
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.4.0] - 06/04/2026** => _00:00_

</summary>

- Remove module `transform` et ses helpers (breaking change)
- Add types `FnBasic`, `Parts`, `PartDiff`, `TimeoutPromise`, `TypeFromTimeout`,
  `TypeFromTimeouts`, `CallBackError`, `CallBackResult`, `Callback`, `CbParams`,
  `ResultFrom` dans `functions/types`
- Add types `PrimitiveS` et `TransformPrimitiveS` dans les globals
- Add utilities `isTypeFn` et `isInstance` dans `globals/utils/is`
- Add constante `PRIMITIVES` dans `globals/constants`
- Refactor `objects/castings/hasKeys` et `keyTypes` : consolidation des dossiers en
  fichiers uniques
- Refactor `objects/typings/hasKeys` et `keyTypes` : consolidation des dossiers en
  fichiers uniques
- Update dépendances (`typescript ^6.0.2`, `rolldown 1.0.0-rc.13`, `oxlint ^1.58.0`,
  etc.)
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.3.1] - 01/04/2026** => _16:13_

</summary>

- Refactor `transform/helpers` to use named exports instead of default exports
- Update helpers index to use `export * from` pattern for cleaner re-exports
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.3.0] - 01/04/2026** => _13:25_

</summary>

- Refactor `partialCall` imports: remove `.1` suffix across all castings modules
- Replace `partialCall(...)` with `partialCall.paramArray(...)` across objects and
  strings castings
- Standardize module import quotes to double quotes
- Update dependencies
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.2.0] - 01/04/2026** => _00:25_

</summary>

- Add `identity`, `identify`, `log10`, `switchValue`, `refunction`, `partialCallO`
  function utilities
- Add string `multichar` helper and complete length casting suite (`exact`, `min`,
  `max`, `range` with inclusive/exclusive variants)
- Add `oxlint` and `oxfmt` configurations
- Remove legacy `prettier`, `eslint` and `rollup` configs
- Replace `rollup` with `rolldown` as bundler
- Update `tsconfig` paths and reformat codebase files
- Update dependencies
- <u>Test coverage **_100%_**</u>

</details>

<br/>

<details>
<summary>

## **[0.1.8] - 29/12/2025** => _11:52_

</summary>

- **Chore**: Bump package version to `0.1.8`
- **Chore**: Update lockfile and auxiliary files
- **Chore**: Update .codebase.json

</details>

<br/>

<details>
<summary>

## **[0.1.7] - 29/12/2025** => _11:42_

</summary>

- **Chore**: Bump package version to `0.1.7`
- **Docs**: Remove placeholder example in `README.md` and tidy CHANGE_LOG link

</details>

<br/>

<details>
<summary>

## **[0.1.6] - 29/12/2025** => _09:14_

</summary>

- **Fix(transform)**: Use `ObjectMapS` instead of `PrimitiveObjectMap` in `union`
  helper to improve typing and compatibility.
- **Refactor(ci)**: Rename `pnpm:lint` VSCode task to `pnpm:ci` and remove
  `pnpm:test` task. _NO_CI_
- **Chore**: Bump package version to `0.1.6`

</details>

<br/>

### Version [0.1.5] --> _2025/12/27 17:32_

- ✨ **feat**: Add NoExtraKeys and NoExtraKeysStrict types
  - Introduced advanced TypeScript types for deep validation of object properties
  - Enhanced type safety with strict property checking
  - Added support for nested object validation

- 🔧 **ci**: Update upgrade workflow
  - Updated CI/CD pipeline to use bemedev upgrade-npm-package
  - Enhanced automated upgrade process

- ✨ **feat**: Update Rollup configuration and add commit message editor
  documentation
  - Enhanced build configuration for better bundling
  - Added comprehensive commit message editor documentation
  - Improved developer documentation

- 🧪 **test**: Comprehensive test coverage
  - <u>Test coverage **_100%_**</u>

<br/>

### Version [0.1.4] --> _2025/09/06 19:25_

-- Upgrade dependencies --

<br/>

### Version [0.1.2] --> _2025/09/06 19:25_

-- Upgrade dependencies --

<br/>

### Version [0.1.1] --> _2025/09/06 19:25_

- ✨ **feat(arrays)**: Add permutations functionality for tuples
  - Introduced new `permutations` module for generating all possible array
    permutations
  - Updated type definitions and exports for arrays
  - Added comprehensive tests for permutations functionality

- ✨ **feat(numbers)**: Add overload methods for percentage calculations
  - Implemented `percent` and `percentS` methods on Number prototype
  - Added string formatting capabilities for percentage values
  - Enhanced number utilities with percentage calculation features

- 🧪 **test**: Add comprehensive test coverage for new features
  - Created test suites for permutations functionality
  - Added validation tests for percentage calculation methods

- 📝 **docs**: Update exports and type definitions
  - Updated index files to include new functionality
  - Enhanced type definitions for better TypeScript support

<br/>

## Auteur

chlbri (bri_lvi@icloud.com)

[My github](https://github.com/chlbri?tab=repositories)

[<svg width="98" height="96" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z" fill="#24292f"/></svg>](https://github.com/chlbri?tab=repositories)

<br/>

## Liens

- [Documentation](https://github.com/chlbri/new-package)
