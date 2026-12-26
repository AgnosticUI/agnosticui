 PRD: Adopt pnpm Workspaces & Turborepo for AgnosticUI v2 Architecture

GitHub Issue: `AgnosticUI/agnosticui#535` Scope: Monorepo workspace linking (`pnpm-workspace.yaml`), topological task orchestration (`turbo.json`), replacing manual `npm pack` / `.tgz` tarball workflows with `workspace:^`, and CI/CD migration—executed via small, human-in-the-loop gated increments.

## 1. Strategic Objectives & Migration Philosophy

1. Eliminate Manual `.tgz` Tarball & Copy Loops: Replace `(cd v2/lib && npm run build && npm pack)` + `(cd v2/site && npm run reinstall:lib)` with deterministic `pnpm` workspace symlinks (`"workspace:^"`), so downstream consumers (`v2/site`, `@agnosticui/a2ui-react`, `@agnosticui/a2ui-vue`, `support-center/*`) consume local `dist/` outputs directly.
2. Prevent Yarn/npm Hoisting & `npm link` Traps: Leverage pnpm's strict, content-addressable non-flat `node_modules` tree so packages cannot accidentally import undeclared phantom dependencies, while deduplicating singleton peer dependencies (`lit`, `react`, `vue`) to prevent `customElements.define()` collisions.
3. Topological Task Orchestration (`turbo.json`): Automatically build upstream dependencies (`@agnosticui/theme-registry` -\> `agnosticui-core` -\> `@agnosticui/a2ui-lit` -\> downstream renderers, demos, and VitePress docs) in exact topological order with local caching (`<2s` on unchanged packages).
4. Zero-Drama, Human-in-the-Loop Gated Rollout: Every single micro-task requires executing a concrete verification command, inspecting the output, and obtaining explicit human sign-off (`- [x]`) before advancing to the next increment.

## 2. Workspace Scope & Boundary Rules

### 2.1 Included Canonical Workspace Members (13 Packages)

`pnpm-workspace.yaml` will include only the 13 first-class packages and applications:

| Workspace Path | Package Name | Upstream Workspace Dependencies |
| --- | --- | --- |
| `v2/theme-registry` | `@agnosticui/theme-registry` | (Leaf — Style Dictionary v4 CSS tokens) |
| `v2/lib` | `agnosticui-core` | `@agnosticui/theme-registry` (`workspace:^`) |
| `v2/cli` | `agnosticui-cli` | (Standalone local-first CLI) |
| `v2/mcp-server` | `@agnosticui/mcp-server` | (Standalone MCP server) |
| `v2/site` | `agnosticui-website` | `agnosticui-core` (`workspace:^`) |
| `v2/a2ui/catalog` | `@agnosticui/a2ui-catalog` | (Reads `v2/lib/src` via `ts-morph`) |
| `v2/a2ui/renderers/lit` | `@agnosticui/a2ui-lit` | `agnosticui-core` (`workspace:^`) |
| `v2/a2ui/renderers/react` | `@agnosticui/a2ui-react` | `@agnosticui/a2ui-lit`, `agnosticui-core` (`workspace:^`) |
| `v2/a2ui/renderers/vue` | `@agnosticui/a2ui-vue` | `@agnosticui/a2ui-lit`, `agnosticui-core` (`workspace:^`) |
| `v2/a2ui/demos/support-center/shared` | `@agnosticui/a2ui-demo-support-center-shared` | `@agnosticui/a2ui-lit` (`workspace:^`) |
| `v2/a2ui/demos/support-center/lit` | `@agnosticui/a2ui-demo-support-center-lit` | `@agnosticui/a2ui-lit`, `agnosticui-core` (`workspace:^`) |
| `v2/a2ui/demos/support-center/react` | `@agnosticui/a2ui-demo-support-center-react` | `@agnosticui/a2ui-react`, `@agnosticui/a2ui-lit`, `agnosticui-core` (`workspace:^`) |
| `v2/a2ui/demos/support-center/vue` | `@agnosticui/a2ui-demo-support-center-vue` | `@agnosticui/a2ui-vue`, `@agnosticui/a2ui-lit`, `agnosticui-core` (`workspace:^`) |

### 2.2 Explicitly Excluded Directories (CRITICAL GUARDRAIL)

- `v2/examples/*` and `v2/playbooks/**` MUST NOT be listed in `pnpm-workspace.yaml`: These directories contain 15+ vendored local-first CLI snapshots whose nested `agnosticui/package.json` files all declare `"name": "agnosticui-core"`. Including them in `pnpm-workspace.yaml` triggers an immediate `ERR_PNPM_WORKSPACE_PKG_NAME_CONFLICT`. They remain standalone consumer projects verified by `v2/scripts/verify-examples.mjs` and `v2/scripts/verify-playbooks.mjs`.
- `v2/skins` and `v2/scripts`: Shared asset/script directories without `package.json`, invoked via root `package.json` scripts.

## 3. Critical Edge Cases & Mitigation Strategy

| Edge Case / Risk | Root Cause in Current Repo | Architectural Mitigation |
| --- | --- | --- |
| 1. Workspace Name Collisions | `v2/examples/*` and `v2/playbooks/**` contain nested `agnosticui/package.json` copies named `"agnosticui-core"`. | Explicitly enumerate the 13 canonical workspace paths in `pnpm-workspace.yaml` rather than broad globs. |
| 2. VitePress Pre-Bundler Stale Cache | Vite pre-bundles `agnosticui-core` into `v2/site/docs/.vitepress/cache` during `docs:dev`, masking live rebuilds of `v2/lib/dist`. | Configure `vite.optimizeDeps.exclude: ['agnosticui-core']` in `v2/site/docs/.vitepress/config.*` so VitePress reads `v2/lib/dist` directly on HMR/reload. |
| 3. Custom Element Singleton Drift | Multiple copies of `lit` in `node_modules` cause `NotSupportedError: Cannot define multiple custom elements with the same tag name`. | Align `lit` (`^3.3.3`) across workspace members and verify dependency resolution via `pnpm why lit`. Where practical, add runtime-level verification that the Lit renderer and demos do not encounter duplicate custom-element registration errors. Correct dependency declarations and peer dependency alignment must prevent duplicate incompatible Lit runtime instances; hoisting alone is not sufficient. |
| 4. Missing Standardized `"build"` Script in `v2/site` | `v2/site/package.json` defines `"docs:build": "vitepress build docs"` instead of `"build"`. | Add `"build": "vitepress build docs"` to `v2/site/package.json` while keeping `"docs:build"` as an alias so Turborepo's `build` pipeline runs seamlessly. |
| 5. Codegen Cycle Risk (`v2/a2ui/catalog`) | `generate-catalog.ts` reads `v2/lib/src` and writes into `v2/a2ui/renderers/lit/src` and `v2/site/docs/public/a2ui/v1/catalog.json`. | Keep `generate` and `check-codegen` as standalone non-cached tasks (`"cache": false`) outside the `^build` DAG to prevent circular task dependencies. `check-codegen` must be read-only and verify that generated artifacts are current. `generate` must run before builds consuming generated artifacts whenever regeneration is required. Neither task may introduce a circular dependency between catalog generation and renderer builds. The catalog is a code-generation dependency, not necessarily a conventional build dependency. |
| 6. Lockfile & CI/CD Drift | Existing workflows (`check-codegen.yml`, `uirig-audit.yml`, `deploy-a2ui-demo.yml`, `cli-tests.yml`) run `npm ci` in subfolders against per-package `package-lock.json`. | Migrate workflows one-by-one to `pnpm/action-setup@v4` + root `pnpm install --frozen-lockfile` only after root `pnpm-lock.yaml` is verified green. |
| 7. Publishing `workspace:^` Protocols | Raw `npm publish` would leak `"workspace:^"` into published manifests. | Always publish via `pnpm --filter <pkg> publish` (or `pnpm -r publish`), which automatically rewrites `"workspace:^"` to concrete semver ranges. Verify the resulting published package manifests through a publish dry run or packed manifest inspection. |

## 4. Topological Build DAG & Target File Changes

### 4.1 Topological Dependency Order (`^build`)

The following diagram represents the intended upstream-to-downstream build relationships. Turborepo must derive actual task ordering from declared package dependencies rather than from diagram positioning alone.

text

```text
@agnosticui/theme-registry (v2/theme-registry)
       │
       ▼
agnosticui-core (v2/lib)
       │
       ├───────────────────────────┐
       ▼                           ▼
@agnosticui/a2ui-lit        agnosticui-website (v2/site)
(v2/a2ui/renderers/lit)
       │
       ├───────────────────────────┬───────────────────────────┐
       ▼                           ▼                           ▼
@agnosticui/a2ui-react      @agnosticui/a2ui-vue      @agnosticui/a2ui-demo-support-center-shared
(v2/a2ui/renderers/react)   (v2/a2ui/renderers/vue)   (v2/a2ui/demos/support-center/shared)
       │                           │                           │
       ▼                           ▼                           ▼
support-center/react        support-center/vue        support-center/lit
```

Dependency graph requirements:

- `agnosticui-core` depends on `@agnosticui/theme-registry`.
- `@agnosticui/a2ui-lit` and `agnosticui-website` depend on `agnosticui-core`.
- `@agnosticui/a2ui-react` and `@agnosticui/a2ui-vue` depend on `@agnosticui/a2ui-lit` and `agnosticui-core`.
- `@agnosticui/a2ui-demo-support-center-shared` depends on `@agnosticui/a2ui-lit`.
- `@agnosticui/a2ui-demo-support-center-lit` depends on `@agnosticui/a2ui-lit` and `agnosticui-core`.
- `@agnosticui/a2ui-demo-support-center-react` depends on `@agnosticui/a2ui-react`, `@agnosticui/a2ui-lit`, and `agnosticui-core`.
- `@agnosticui/a2ui-demo-support-center-vue` depends on `@agnosticui/a2ui-vue`, `@agnosticui/a2ui-lit`, and `agnosticui-core`.
- The support-center shared package is a dependency only where explicitly declared in the relevant demo package manifest. Do not introduce dependencies solely to match the diagram.
- `@agnosticui/a2ui-catalog` reads `v2/lib/src` and generates artifacts consumed by the Lit renderer and site. Treat this as a code-generation relationship rather than automatically introducing a conventional `^build` dependency. Its generation and verification tasks must follow the codegen execution requirements in Section 3.

### 4.2 Target File Tree Changes

text

```text
├── pnpm-workspace.yaml                       # NEW: Explicit 13 canonical workspace packages (excludes examples/playbooks)
├── pnpm-lock.yaml                            # NEW: Single deterministic root lockfile
├── .npmrc                                    # NEW: strict-peer-dependencies=false, public-hoist-pattern for lit/types
├── turbo.json                                # NEW: Topological pipeline (build, test, lint, typecheck, check-codegen)
├── package.json                              # UPDATED: packageManager pnpm@12.23.0 + root turbo/pnpm scripts
├── CONTRIBUTING.md & README.md               # UPDATED: 3-command contributor guide (install pnpm@12, pnpm install, pnpm build)
├── .github/workflows/
│   ├── check-codegen.yml                     # UPDATED: pnpm/action-setup + root pnpm install --frozen-lockfile
│   ├── cli-tests.yml                         # UPDATED: pnpm filter @agnosticui-cli test
│   ├── deploy-a2ui-demo.yml                  # UPDATED: pnpm filter build for lit support-center demo
│   └── uirig-audit.yml                       # UPDATED: pnpm filter agnosticui-core uirig audit
└── v2/
    ├── lib/package.json                      # UPDATED: Link @agnosticui/theme-registry via workspace:^
    ├── site/package.json                     # UPDATED: Replace file:../lib/*.tgz with workspace:^ + add "build" script
    ├── site/docs/.vitepress/config.*         # UPDATED: Exclude agnosticui-core from vite.optimizeDeps for live HMR
    └── a2ui/**/package.json                  # UPDATED: Link internal @agnosticui/* deps via workspace:^
```

## 5. Micro-Task Implementation Plan (Human-in-the-Loop Gated)

> Execution Rule: Complete one task at a time. Run the task's Verification Gate, inspect the output, and wait for explicit human sign-off (`- [x]`) before proceeding to the next task.

### Phase 1: Workspace Foundation (`pnpm-workspace.yaml` & Root Lockfile)

- [x] Task 1.1: Verify pnpm@12.x availability (pnpm@12.23.0) and add "packageManager": "pnpm@12.23.0" to root package.json.
  - Verification Gate: Run `pnpm --version` and confirm zero errors on `node v2/scripts/check-catalog-id.mjs`.
- [x] Task 1.2: Create pnpm-workspace.yaml enumerating the exact 13 canonical workspace packages (v2/theme-registry, v2/lib, v2/cli, v2/mcp-server, v2/site, v2/a2ui/catalog, v2/a2ui/renderers/*, v2/a2ui/demos/support-center/*) and explicitly excluding v2/examples/** and v2/playbooks/**, plus create .npmrc for clean peer resolution.
  - Verification Gate: Run `pnpm list -r --depth -1` and confirm all 13 packages are discovered with zero name conflicts (`ERR_PNPM_WORKSPACE_PKG_NAME_CONFLICT`).
- [x] Task 1.3: Run root pnpm install to generate pnpm-lock.yaml, remove redundant per-package package-lock.json files inside the 13 workspace members (keeping v2/examples/* and v2/playbooks/** lockfiles untouched), and verify .githooks/pre-commit (prepare) still executes cleanly.
  - Verification Gate: Run `pnpm why lit` (confirm aligned Lit dependency resolution without duplicate incompatible runtime versions) and `git hook run pre-commit` (confirm `check-catalog-id.mjs --staged` passes).

### Phase 2: Internal `workspace:^` Linking & Tarball Replacement

- [x] Task 2.1: Link v2/lib (agnosticui-core) to @agnosticui/theme-registry ("workspace:^") and update v2/lib/README.md for workspace usage, verifying pnpm --filter agnosticui-core build rebuilds tokens and core components cleanly.
  - Verification Gate: Run `pnpm --filter agnosticui-core build && pnpm --filter agnosticui-core test && pnpm --filter agnosticui-core typecheck`.
- [x] Task 2.2: Replace "agnosticui-core": "file:../lib/agnosticui-core-2.0.0-alpha.33.tgz" in v2/site/package.json with "agnosticui-core": "workspace:^", add "build": "vitepress build docs" to v2/site/package.json, configure vite.optimizeDeps.exclude: ['agnosticui-core'] in v2/site/docs/.vitepress/config.*, and update v2/site/README.md to remove tarball/pack instructions.
  - Verification Gate: Run `pnpm --filter agnosticui-website build` and verify in dev mode (`pnpm --filter agnosticui-website docs:dev`) that a change rebuilt in `v2/lib` reflects in VitePress without `npm pack`.
- [x] Task 2.3: Link @agnosticui/a2ui-lit, @agnosticui/a2ui-react, and @agnosticui/a2ui-vue to internal workspace dependencies via "workspace:^" (replacing published alpha ranges for internal packages), update their README.md files for workspace development, and verify topological build + tests across all 3 renderers.
  - Verification Gate: Run `pnpm --filter "./v2/a2ui/renderers/*" build && pnpm --filter "./v2/a2ui/renderers/*" test`.
- [x] Task 2.4: Link v2/a2ui/demos/support-center/{shared,lit,react,vue} to local workspace packages via "workspace:^", update their README.md files for workspace development, and verify all 4 demo workspaces typecheck and build cleanly.
  - Verification Gate: Run `pnpm --filter "./v2/a2ui/demos/support-center/*" typecheck && pnpm --filter "./v2/a2ui/demos/support-center/*" build`.

### Phase 3: Lightweight Turborepo Pipeline (`turbo.json`)

- [x] Task 3.1: Install turbo as a root dev dependency and create turbo.json with topological build, test, lint, and typecheck tasks, plus uncached check-codegen.
  - Verification Gate: Run `pnpm turbo run build` from the root and confirm topological execution order completes without errors.

- [x] Task 3.2: Run a second consecutive pnpm turbo run build to verify local task caching hits FULL TURBO under 2 seconds, and add root convenience scripts (build, test, lint, dev:site) to root package.json.
  - Verification Gate: Run `pnpm build` twice and confirm the second pass hits cached outputs in under 2 seconds with FULL TURBO.

### Phase 4: CI Migration, Example Health & Documentation

> Execution Dependency: Phase 4 cannot begin until all Phase 3 verification gates have passed, including successful topological builds and the second-run cache verification.

- [x] Task 4.1: Update the codegen drift workflow to install dependencies once at the repository root using frozen lockfile mode and run the catalog drift verification.
  - Verification Gate: Run the catalog drift check locally from a clean install and confirm zero untracked or modified generated files.

- [x] Task 4.2: Update the CLI tests, accessibility audit, and demo deployment workflows (plus visual-regression.yml) to use root pnpm installation and targeted workspace filters.
  - Verification Gate: Execute each targeted workspace filter locally and confirm exit code zero across tests, audit, and production build.

- [x] Task 4.3: Run the standalone example and playbook verification scripts to confirm that excluding those directories from the workspace preserved their independent health checks.
  - Verification Gate: Execute both verification scripts and confirm zero regressions across examples and playbooks.

- [x] Task 4.4: Document the three-step contributor setup (installing/activating pnpm@12.23.0, installing at root, and building via Turborepo) in the contributor guide and repository overview.
  - Verification Gate: Review both Markdown guides against a fresh checkout walkthrough and obtain final sign-off.

### Phase 5: Final Acceptance Criteria

- [x] Criterion 5.1: A single root `pnpm install --frozen-lockfile` command installs and links all thirteen canonical v2 workspace packages without name collisions.

- [ ] Criterion 5.2: Token updates in the theme registry and component updates in core or Lit renderers propagate automatically through the correct topological build order without manual tarball packing or copying *(note: `v2/site` requires `pnpm --filter agnosticui-website sync-tokens` / `refresh:lib` to copy compiled CSS tokens into `docs/public/`)*.

- [x] Criterion 5.3: Publishing workspace packages resolves internal `workspace:^` protocol ranges to valid semantic version ranges, with no unresolved workspace protocols in published package manifests.

- [x] Criterion 5.4: Cached Turborepo builds finish in under two seconds when no relevant workspace files have changed, with subsequent runs reporting `FULL TURBO`.

- [x] Criterion 5.5: All migrated CI workflows pass using root dependency installation and targeted workspace filters.

- [x] Criterion 5.6: Standalone example and playbook verification scripts pass without regressions, and excluded directories remain independent consumer projects.

- [x] Criterion 5.7: Contributor documentation accurately describes Corepack setup, root dependency installation, and Turborepo build commands.