# Session Continuity & Roadmap — Vue 3 Named Template Slots (`v2/lib` & `v2/site`)

- **Tracking Issue:** `AgnosticUI/agnosticui#542` (`https://github.com`, Open)
- **Completed Predecessors:**
  - `AgnosticUI/agnosticui#540` & `#541` (`a1d9c4d` — `VuePopover` reference implementation)
  - Phase 1 PR (`fix/542-vue-copy-button-named-slots` — `VueCopyButton` pilot, merged to `master`)
  - Phase 2 PR (`fix/542-vue-tag-named-slots` — `VueTag` & `VueTagFx`, merged to `master`)
  - Phase 3A PR (`AgnosticUI/agnosticui#545`, `f1786cc9c` — `VueHeader`, merged to `master`)
  - Phase 3B PR (`fix/542-vue-collapsible-named-slots` — `VueCollapsible`, merged to `master`)
  - Phase 3C PR (`fix/542-vue-image-named-slots` — `VueImage`, merged to `master`)
  - Phase 3D PR (`fix/542-vue-card-named-slots` — `VueCard`, ready/merged)
- **Active Branch:** `fix/542-vue-card-named-slots` (next branch: `fix/542-vue-input-named-slots`)
- **Last Checkpoint:** December 25, 2026 — **Completed Phase 3D (`VueCard`): replaced `<slot name="..." slot="..." />` elements with guarded `v-if="$slots.<name>"` wrappers + `style="display: contents;"` for `media`, `header`, and `footer`, preserved reactive props in `setup()`, added `VueCard.spec.ts`, updated `card.md`, and verified in VitePress.**

---

## Status Legend
- ✅ **Completed** — Unit-tested, documented, HITL verified in VitePress, and merged to `master`
- 🎯 **In Focus / Active** — Immediate next step (PR #7 of `#542`)
- 🔜 **Next on Deck** — Queued single-component PRs
- 📥 **Backlog / Upcoming** — Remaining PRs (`VueSidebar` intentionally deprioritized to last)

---

## Key Library Conventions Learned (Apply to All Remaining PRs)
1. **No `<style scoped>` in `v2/lib` `.vue` wrappers:** `vite.config.ts` extracts `<style scoped>` into separate `.css` files that are not exported in `package.json`. Deliver any wrapper/projected-child styling via core Shadow DOM (`::slotted(...)`) or inline styles on the wrapper/projected element in JS (`onMounted`/`onUpdated`).
2. **Mount Attached & Await `updateComplete` in Vitest:** Always pass `{ attachTo: document.body }` to `@vue/test-utils` `mount()`, `await el.updateComplete` before querying `shadowRoot`, assert `(outlet as HTMLSlotElement).assignedElements()`, and call `wrapper.unmount()`.
3. **Git Sync Convention:** Always use `git pull --rebase origin master` when syncing `master`.
4. **Live VitePress Examples Audit:** `SidebarExamples.vue` still uses legacy `slot="..."` attributes and should be updated to `<template #...>` in Phase 5; `InputExamples.vue`, `TimelineExamples.vue`, `MenuExamples.vue`, and `ContentPaginationExamples.vue` already use `<template #...>`.

---

## Multi-Phase Rollout Status (1 PR per Component / Family)

1. **Phase 0: `VuePopover` Reference** — ✅ **Completed** *(`#541` / `a1d9c4d`)*: Guarded `trigger`, `title`, `content` wrappers with `v-if="$slots.<name>"`, kept `<slot />` fallback, resolved core ARIA/focus when wrapped, and added specs + docs.
2. **Phase 1: `VueCopyButton` Pilot** — ✅ **Completed** *(`fix/542-vue-copy-button-named-slots`)*: Added `<slot />` fallback, added `.ag-icon-slot::slotted(span)` sizing in `_CopyButton.ts`, created `VueCopyButton.spec.ts`, and updated `copybutton.md` + `CopyButtonExamples.vue`.
3. **Phase 2: Broken Bare-Slot Tags (`VueTag` & `VueTagFx`)** — ✅ **Completed** *(`fix/542-vue-tag-named-slots`)*: Replaced bare `<slot name="close" />` with guarded `v-if="$slots.close"` wrapper + inline close-control styling, verified `assignedElements()` in specs, and updated `tag.md` + `TagExamples.vue`.
4. **Phase 3A: `VueHeader` (`logo`)** — ✅ **Completed** *(`#545` / `f1786cc9c`)*: Guarded `slot="logo"` with `v-if="$slots.logo"`, preserved reactive props, added `VueHeader.spec.ts`, and updated `header.md`.
5. **Phase 3B: `VueCollapsible` (`summary`, `indicator`)** — ✅ **Completed** *(`fix/542-vue-collapsible-named-slots`)*: Guarded `slot="summary"` and `slot="indicator"` with `v-if="$slots.<name>"`, pruned unused `collapsibleRef`, added `VueCollapsible.spec.ts`, and documented `Slots` in `collapsible.md`.
6. **Phase 3C: `VueImage` (`placeholder`, `error`)** — ✅ **Completed** *(`fix/542-vue-image-named-slots`)*: Replaced `<slot name="..." slot="..." />` with guarded `v-if="$slots.<name>"` wrappers, added `VueImage.spec.ts`, and updated `ImageExamples.vue` + `image.md`.
7. **Phase 3D: `VueCard` (`media`, `header`, `footer`)** — ✅ **Completed** *(`fix/542-vue-card-named-slots`)*: Replaced `<slot name="..." slot="..." />` with guarded `v-if="$slots.<name>"` wrappers, preserved reactive props, added `VueCard.spec.ts`, and updated `card.md`.
8. **Phase 4: Audit & Spec Pass (`VueInput`, `TimelineItem`, `VueMenu`, `VueContentPagination`)** — 🎯 **In Focus / Active** *(4 separate PRs — starting with `VueInput` on `fix/542-vue-input-named-slots`)*: Verify named slot projection (`addon-left`, `addon-right`), add missing `<slot />` fallbacks, audit `_Input.ts` / `TimelineItem` / `VueMenu` / `Pagination/vue/VueContentPagination.vue`, and add Vitest specs + docs updates.
9. **Phase 5: `VueSidebar` Navigation** — 📥 **Backlog / Upcoming** *(Final PR — Deprioritized)*: Fix 6 bare slots (`ag-header`, `ag-header-start`, `ag-header-end`, `ag-header-toggle`, `ag-toggle-icon`, `ag-footer`), audit `_Sidebar.ts` slot queries, update `SidebarExamples.vue`, and run responsive HITL check.

---

## Standard Per-PR Methodical Checklist

1. **Branch & Inspect:** Cut `fix/542-<component>-named-slots` from `master` (`git pull --rebase origin master`); inspect `Vue<Component>.vue`, core `_<Component>.ts` (`querySelector`, `assignedElements`, `::slotted(...)`), existing `.spec.ts`, and `v2/site/docs/components/<component>.md`.
2. **TDD Loop (`TEST -> RED -> IMPL -> GREEN`):** Verify unslotted state does not render empty wrappers, verify legacy `slot="..."` fallback, test `<template #<slotname>>` projection + `{ attachTo: document.body }` + `updateComplete` + `assignedElements()`, verify core DOM/CSS behavior without `<style scoped>`, and ensure `lint`, `typecheck`, and `test` pass.
3. **Docs & Live VitePress Example:** Update `v2/site/docs/components/<component>.md` and `v2/site/docs/examples/<Component>Examples.vue` to demonstrate `<template #[slotname]>`.
4. **Mandatory HITL Spot Check:** Run `pnpm --filter agnosticui-core build` and `pnpm --filter agnosticui-website docs:dev`, then verify rendering and interactions across light and dark modes before opening the PR.

---

## Copy-Pasteable Prompt for Next Session

> Read `v2/lib/docs/NEXT_PROMPT.md` first.
> Phases 0 (`VuePopover`), 1 (`VueCopyButton`), 2 (`VueTag` & `VueTagFx`), and 3A–3D (`VueHeader`, `VueCollapsible`, `VueImage`, `VueCard`) are complete. Proceed with **Phase 4A: `VueInput` (`addon-left` & `addon-right` slots)** on `fix/542-vue-input-named-slots`.
> **Rules to follow:** Do not use `<style scoped>` in `v2/lib` `.vue` wrappers, mounat attached (`{ attachTo: document.body }`) + `await el.updateComplete` + assert `assignedElements()` in Vitest specs, use `git pull --rebase origin master`, and pause for my HITL verification (`pnpm --filter agnosticui-core build` and `pnpm --filter agnosticui-website docs:dev`) before opening the PR.
