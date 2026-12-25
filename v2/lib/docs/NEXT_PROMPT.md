# Session Continuity & Roadmap — Vue 3 Named Template Slots (`v2/lib` & `v2/site`)

- **Tracking Issue:** `AgnosticUI/agnosticui#542` (`https://github.com`, Open)
- **Completed Predecessors:**
  - `AgnosticUI/agnosticui#540` & `#541` (`a1d9c4d` — `VuePopover` reference implementation)
  - Phase 1 PR (`fix/542-vue-copy-button-named-slots` — `VueCopyButton` pilot, merged to `master`)
  - Phase 2 PR (`fix/542-vue-tag-named-slots` — `VueTag` & `VueTagFx`, merged to `master`)
- **Active Branch:** `fix/542-vue-header-named-slots` (next branch: `fix/542-vue-collapsible-named-slots`)
- **Last Checkpoint:** December 24, 2026 — **Completed and merged Phase 2 (`VueTag` & `VueTagFx`): guarded `slot="close"` wrapper with `v-if="$slots.close"`, delivered close-control styles inline (avoiding `<style scoped>` CSS extraction in `v2/lib`), verified `assignedElements()` shadow slot assignment in `VueTag.spec.ts` & `VueTagFx.spec.ts`, and updated `tag.md` & `TagExamples.vue`.**

---

## Status Legend
- ✅ **Completed** — Unit-tested, documented, HITL verified in VitePress, and merged to `master`
- 🎯 **In Focus / Active** — Immediate next step (PR #3 of `#542`)
- 🔜 **Next on Deck** — Queued single-component PRs
- 📥 **Backlog / Upcoming** — Remaining PRs (`VueSidebar` intentionally deprioritized to last)

---

## Key Library Conventions Learned (Apply to All Remaining PRs)
1. **No `<style scoped>` in `v2/lib` `.vue` wrappers:** `vite.config.ts` extracts `<style scoped>` into separate `.css` files that are not exported in `package.json`. Deliver any wrapper/projected-child styling via core Shadow DOM (`::slotted(...)`) or inline styles on the wrapper/projected element in JS (`onMounted`/`onUpdated`).
2. **Assert Shadow Slot Assignment:** In every Vitest spec, verify both the light-DOM `[slot="..."]` wrapper and `(shadowRoot.querySelector('slot[name="..."]') as HTMLSlotElement).assignedElements()`.
3. **Git Sync Convention:** Always use `git pull --rebase origin master` when syncing `master`.

---

## Multi-Phase Rollout Status (1 PR per Component / Family)

1. **Phase 0: `VuePopover` Reference** — ✅ **Completed** *(`#541` / `a1d9c4d`)*: Guarded `trigger`, `title`, `content` wrappers with `v-if="$slots.<name>"`, kept `<slot />` fallback, resolved core ARIA/focus when wrapped, and added specs + docs.
2. **Phase 1: `VueCopyButton` Pilot** — ✅ **Completed** *(`fix/542-vue-copy-button-named-slots`)*: Added `<slot />` fallback, added `.ag-icon-slot::slotted(span)` sizing in `_CopyButton.ts`, created `VueCopyButton.spec.ts`, and updated `copybutton.md` + `CopyButtonExamples.vue`.
3. **Phase 2: Broken Bare-Slot Tags (`VueTag` & `VueTagFx`)** — ✅ **Completed** *(`fix/542-vue-tag-named-slots`)*: Replaced bare `<slot name="close" />` with guarded `v-if="$slots.close"` wrapper + inline close-control styling, verified `assignedElements()` in specs, and updated `tag.md` + `TagExamples.vue`.
4. **Phase 3A: `VueHeader` (`logo`)** — 🎯 **In Focus / Active** *(`fix/542-vue-header-named-slots`)*: Guard unconditional `<span slot="logo">` with `v-if="$slots.logo"`, audit `_Header.ts` `[slot="logo"]` styling/layout, add `VueHeader.spec.ts` (asserting no empty wrapper when unslotted + `assignedElements()` when slotted), and update `header.md` + `HeaderExamples.vue`.
5. **Phase 3B–3D: Remaining Unguarded & `<slot slot="...">` Wrappers** — 🔜 **Next on Deck** *(3 separate PRs)*:
   - `VueCollapsible` (`summary` — add `v-if="$slots.summary"` guard)
   - `VueImage` (`placeholder`, `error` — replace `<slot name="..." slot="..." />` with guarded wrappers + `<slot />`)
   - `VueCard` (`media`, `header`, `footer` — replace `<slot name="..." slot="..." />` with guarded wrappers + `<slot />`)
6. **Phase 4: Audit & Spec Pass (`VueInput`, `TimelineItem`, `VueMenu`, `VueContentPagination`)** — 📥 **Backlog / Upcoming** *(4 separate PRs)*: Verify named slot projection, add missing `<slot />` fallbacks, audit `Pagination/vue/VueContentPagination.vue`, and add Vitest specs + VitePress examples.
7. **Phase 5: `VueSidebar` Navigation** — 📥 **Backlog / Upcoming** *(Final PR — Deprioritized)*: Fix 6 bare slots (`ag-header`, `ag-header-start`, `ag-header-end`, `ag-header-toggle`, `ag-toggle-icon`, `ag-footer`), audit `_Sidebar.ts` slot queries, and run responsive HITL check.

---

## Standard Per-PR Methodical Checklist

1. **Branch & Inspect:** Cut `fix/542-<component>-named-slots` from `master` (`git pull --rebase origin master`); inspect `Vue<Component>.vue`, core `_<Component>.ts` (`querySelector`, `assignedElements`, `::slotted(...)`), existing `.spec.ts`, and `v2/site/docs/components/<component>.md`.
2. **TDD Loop (`TEST -> RED -> IMPL -> GREEN`):** Verify unslotted state does not render empty wrappers, verify legacy `slot="..."` fallback, test `<template #<slotname>>` projection + `assignedElements()`, verify core DOM/CSS behavior without `<style scoped>`, and ensure `lint`, `typecheck`, and `test` pass.
3. **Docs & Live VitePress Example:** Update `v2/site/docs/components/<component>.md` and `v2/site/docs/examples/<Component>Examples.vue` to demonstrate `<template #[slotname]>`.
4. **Mandatory HITL Spot Check:** Run `pnpm --filter agnosticui-core build` and `pnpm --filter agnosticui-website docs:dev`, then verify rendering and interactions across light and dark modes before opening the PR.

---

## Copy-Pasteable Prompt for Next Session

> Read `v2/lib/docs/NEXT_PROMPT.md` first.
> Phases 0 (`VuePopover`), 1 (`VueCopyButton`), and 2 (`VueTag` & `VueTagFx`) are merged. Check the current status in `NEXT_PROMPT.md` and proceed with the active Phase (`VueHeader` on `fix/542-vue-header-named-slots` or the next queued component).
> **Rules to follow:** Do not use `<style scoped>` in `v2/lib` `.vue` wrappers, assert `assignedElements()` in Vitest specs, use `git pull --rebase origin master`, and pause for my HITL verification (`pnpm --filter agnosticui-core build` and `pnpm --filter agnosticui-website docs:dev`) before opening the PR.
