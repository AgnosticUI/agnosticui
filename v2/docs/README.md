# AgnosticUI v2 Documentation

This directory contains the core architectural and development documentation for AgnosticUI v2.

## Document Structure

### Core Documents

1. **[DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)** - **START HERE**
   - Comprehensive development guide consolidating all patterns and best practices
   - Covers:
     - Monorepo commands (`pnpm` + Turborepo)
     - Design token system
     - Component development workflow
     - Event patterns
     - Vue integration patterns
     - Testing & verification
     - Critical patterns & rules
   - **Use this as your primary reference for all development work**

2. **[CLI.md](./CLI.md)** - CLI developer guide
   - Build, test, publish (via `pnpm publish`), and troubleshoot `agnosticui-cli` and `agnosticui-core`
   - See also: [`v2/cli/README.md`](../cli/README.md) for user-facing docs

3. **[PRD_MONOREPO.md](./PRD_MONOREPO.md)** - Monorepo architecture reference
   - Documents the 13 canonical workspace packages, topological build order, and why `v2/examples/*` & `v2/playbooks/**` are intentionally excluded

4. **[FX_PLAN.md](./FX_PLAN.md)** - FX (animation/motion) plan
   - Architecture spec for component animation variants

---

## Monorepo Cheatsheet (`pnpm` + Turborepo)

All commands below run from the **repository root** (no `cd` into subfolders needed):

### Golden Rules

1. **Install only at the root:** Run `pnpm install` from the repo root. Never run `npm install` inside `v2/lib`, `v2/site`, or `v2/cli`.
2. **Target a package with `--filter <package-name>`:** Use the `"name"` field from each package's `package.json`:
   - `agnosticui-core` → `v2/lib`
   - `agnosticui-website` → `v2/site`
   - `agnosticui-cli` → `v2/cli`
   - `@agnosticui/theme-registry` → `v2/theme-registry`
   - `@agnosticui/a2ui-catalog` → `v2/a2ui/catalog`
3. **No `.tgz` tarballs needed for VitePress:** `v2/site` links directly to `v2/lib` via `"workspace:^"`. Always run `pnpm --filter agnosticui-core build` first (it compiles components, tokens, and `motion-utilities.css`), and follow with `pnpm --filter agnosticui-website refresh:lib` whenever design tokens in `v2/theme-registry` or `v2/lib/src/styles/motion.styles.ts` change.

### Everyday Commands

```bash
# Across the whole monorepo (cached via Turborepo)
pnpm build                                        # Build all 13 packages in topological order
pnpm test                                         # Run tests across all workspaces
pnpm lint                                         # Lint all workspaces
pnpm typecheck                                    # Typecheck all workspaces

# Component library (v2/lib -> agnosticui-core)
pnpm --filter agnosticui-core build               # Rebuild tokens + library bundle
pnpm --filter agnosticui-core test                # Run Vitest suite
pnpm --filter agnosticui-core exec vitest run src/components/Button/  # Single component spec
pnpm --filter agnosticui-core typecheck           # TypeScript check
pnpm --filter agnosticui-core lint                # ESLint check
pnpm --filter agnosticui-core scaffold MyComp     # Scaffold a new component

# VitePress documentation site (v2/site -> agnosticui-website)
pnpm --filter agnosticui-website docs:dev         # Start local docs server (port 8000)
pnpm --filter agnosticui-website clear:cache      # Clear VitePress cache
pnpm --filter agnosticui-website refresh:lib      # Clear cache + sync CSS tokens

# CLI (v2/cli -> agnosticui-cli)
pnpm --filter agnosticui-cli build                # Build CLI
pnpm --filter agnosticui-cli test                 # Run CLI tests
```

---

## For LLM Assistants

When asked to develop an AgnosticUI v2 component:

1. **Read** `DEVELOPMENT_GUIDE.md` first - it contains all patterns you need
2. **Follow** the component development workflow section
3. **Reference** specific pattern sections as needed (event patterns, Vue integration, etc.)
4. **Inform the developer** when builds/tests are needed using `pnpm --filter ...` commands

## Document Maintenance

When discovering new patterns or making architectural decisions:

1. Update `DEVELOPMENT_GUIDE.md` with the new pattern
2. Add to the appropriate section (or create a new section if needed)
3. Update the "Quick Reference: Common Mistakes" table if applicable
4. Update the "Last Updated" date at the bottom
