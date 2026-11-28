# AgnosticUI A2UI v1.0 Support Center Studio (`lit/`, `react/`, `vue/`)

Interactive offline-first reference applications demonstrating **A2UI `v1.0`** conversational generative UI surfaces (`AgMessageBubble`, `AgCombobox`, `AgCard`, `AgInput`, `AgToggle`, `AgCheckbox`, `AgButton`), **Form-Associated Custom Element (FACE) validation**, two-way `@path` DataModel reactivity, and live switching across **21+ AgnosticUI runtime skins** (including an **Evergreen** skin) + Light/Dark mode.

## Directory Structure

```text
v2/a2ui/demos/support-center/
├── shared/   # Shared A2UI v1.0 fixtures, studio CSS, Evergreen skin & local/live compiler
├── lit/      # Lit Web Components studio (<ag-a2ui-studio> + @agnosticui/a2ui-lit)
├── react/    # React 19 studio (<AgA2uiSurface> + useA2uiSurface + @agnosticui/a2ui-react)
└── vue/      # Vue 3 studio (<AgA2uiSurface> + useA2uiSurface + @agnosticui/a2ui-vue)
```

## Quick Start (From Repository Root)

All demo workspaces link directly to local packages via pnpm `workspace:^` (no `.tgz` tarballs or `npm pack` needed). On a fresh checkout, build workspace dependencies once (`pnpm build` at root or `pnpm --filter @agnosticui/a2ui-demo-support-center-lit... build`), then start any studio directly:

```bash
# Lit
pnpm --filter @agnosticui/a2ui-demo-support-center-lit dev

# React 19
pnpm --filter @agnosticui/a2ui-demo-support-center-react dev

# Vue 3
pnpm --filter @agnosticui/a2ui-demo-support-center-vue dev
```

## Regenerating Catalog & Building Renderers

Whenever you modify `v2/lib` props, `codegen.config.ts`, or `generate-catalog.ts`, run the all-in-one rebuild script from the **repository root**:

```bash
pnpm --filter @agnosticui/a2ui-catalog rebuild:all
```

Because all demo apps consume the workspace renderers via `workspace:^`, changes built in `v2/lib` or `v2/a2ui/renderers/*` are immediately reflected without reinstalling dependencies.
