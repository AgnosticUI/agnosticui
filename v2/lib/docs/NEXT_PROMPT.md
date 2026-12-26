# Session Continuity & Roadmap — Vue 3 Named Template Slots (`v2/lib` & `v2/site`)

- **Tracking Issue:** `AgnosticUI/agnosticui#542` (`https://github.com`, Ready to Close upon PR merge)
- **Completed Predecessors:**
  - `AgnosticUI/agnosticui#540` & `#541` (`a1d9c4d` — `VuePopover` reference implementation)
  - Phase 1 PR (`fix/542-vue-copy-button-named-slots` — `VueCopyButton` pilot, merged to `master`)
  - Phase 2 PR (`fix/542-vue-tag-named-slots` — `VueTag` & `VueTagFx`, merged to `master`)
  - Phase 3A PR (`AgnosticUI/agnosticui#545`, `f1786cc9c` — `VueHeader`, merged to `master`)
  - Phase 3B PR (`fix/542-vue-collapsible-named-slots` — `VueCollapsible`, merged to `master`)
  - Phase 3C PR (`fix/542-vue-image-named-slots` — `VueImage`, merged to `master`)
  - Phase 3D PR (`fix/542-vue-card-named-slots` — `VueCard`, merged to `master`)
  - Phase 4A PR (`fix/542-vue-input-named-slots` — `VueInput`, merged to `master`)
  - Phase 4B PR (`fix/542-vue-timeline-named-slots` — `TimelineItem`, merged to `master`)
  - Phase 4C PR (`fix/542-vue-menu-named-slots` — `VueMenu`, merged to `master`)
  - Phase 4D PR (`fix/542-vue-content-pagination-named-slots` — `VueContentPagination`, merged to `master`)
  - Phase 5 PR (`fix/542-vue-sidebar-named-slots` — `VueSidebar`, final PR of `#542`)
- **Active Branch:** `fix/542-vue-sidebar-named-slots`
- **Last Checkpoint:** December 25, 2026 — **Completed Phase 5 (`VueSidebar` — Final PR of `#542`): wrapped all 6 named slots (`ag-header`, `ag-header-start`, `ag-header-end`, `ag-header-toggle`, `ag-toggle-icon`, `ag-footer`) in guarded `v-if="$slots['<name>']"` wrappers + `style="display: contents;"`, injected zero-specificity `:where(.ag-vue-sidebar-toggle-icon-slot) :where(svg)` default icon sizing, preserved `<slot />` fallback, added `VueSidebar.spec.ts`, and updated `sidebar.md` + `SidebarExamples.vue`.**

---

## Status Legend
- ✅ **Completed** — Unit-tested, documented, HITL verified in VitePress, and merged to `master`

---

## Key Library Conventions Established Across `#542`
1. **No `<style scoped>` in `v2/lib` `.vue` wrappers:** `vite.config.ts` extracts `<style scoped>` into separate `.css` files that are not exported in `package.json`. Deliver wrapper/projected-child styling via core Shadow DOM (`::slotted(...)`), zero-specificity `:where(...)` head styles, or inline styles on the wrapper/projected element.
2. **Mount Attached & Await `updateComplete` in Vitest:** Always pass `{ attachTo: document.body }` to `@vue/test-utils` `mount()`, `await el.updateComplete` before querying `shadowRoot`, assert `(outlet as HTMLSlotElement).assignedElements()`, and call `wrapper.unmount()`.
3. **Avoid `display: contents` inside `display: flex` single-item slots:** When a core slot container uses `display: flex` and expects multi-node content to remain a single flex item, keep the wrapper `<span>` as a normal box rather than `display: contents`.
4. **Git Sync Convention:** Always use `git pull --rebase origin master` when syncing `master`.

---

## Complete Multi-Phase Rollout Summary (All Phases Complete)

1. **Phase 0: `VuePopover` Reference** — ✅ **Completed** *(`#541` / `a1d9c4d`)*
2. **Phase 1: `VueCopyButton` Pilot** — ✅ **Completed** *(`fix/542-vue-copy-button-named-slots`)*
3. **Phase 2: Broken Bare-Slot Tags (`VueTag` & `VueTagFx`)** — ✅ **Completed** *(`fix/542-vue-tag-named-slots`)*
4. **Phase 3A: `VueHeader` (`logo`)** — ✅ **Completed** *(`#545` / `f1786cc9c`)*
5. **Phase 3B: `VueCollapsible` (`summary`, `indicator`)** — ✅ **Completed** *(`fix/542-vue-collapsible-named-slots`)*
6. **Phase 3C: `VueImage` (`placeholder`, `error`)** — ✅ **Completed** *(`fix/542-vue-image-named-slots`)*
7. **Phase 3D: `VueCard` (`media`, `header`, `footer`)** — ✅ **Completed** *(`fix/542-vue-card-named-slots`)*
8. **Phase 4A: `VueInput` (`addon-left`, `addon-right`)** — ✅ **Completed** *(`fix/542-vue-input-named-slots`)*
9. **Phase 4B: `TimelineItem` (`ag-start`, `ag-marker`, `ag-end`)** — ✅ **Completed** *(`fix/542-vue-timeline-named-slots`)*
10. **Phase 4C: `VueMenu` (`menu`)** — ✅ **Completed** *(`fix/542-vue-menu-named-slots`)*
11. **Phase 4D: `VueContentPagination` (`previous-icon`, `next-icon`, `parent-icon`)** — ✅ **Completed** *(`fix/542-vue-content-pagination-named-slots`)*
12. **Phase 5: `VueSidebar` (`ag-header`, `ag-header-start`, `ag-header-end`, `ag-header-toggle`, `ag-toggle-icon`, `ag-footer`)** — ✅ **Completed** *(`fix/542-vue-sidebar-named-slots`)*
