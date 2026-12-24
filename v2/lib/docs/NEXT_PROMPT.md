Session Continuity & Roadmap — Vue 3 Named Template Slots (v2/lib & v2/site)

• Tracking Issue: AgnosticUI/agnosticui#542 (Open)
• Completed Predecessors:
	• AgnosticUI/agnosticui#540 & #541 (a1d9c4d — VuePopover reference implementation)
	• Phase 1 PR (fix/542-vue-copy-button-named-slots — VueCopyButton pilot)
• Active Branch: fix/542-vue-copy-button-named-slots (next branch: fix/542-vue-tag-named-slots)
• Last Checkpoint: December 24, 2026 — Completed Phase 1 (VueCopyButton): added <slot /> legacy fallback, added .ag-icon-slot::slotted(span) sizing in _CopyButton.ts, added VueCopyButton.spec.ts, updated copybutton.md and CopyButtonExamples.vue, and verified via VitePress HITL click-check.

Status Legend

• ✅ Completed — Unit-tested, documented, HITL verified in VitePress, and ready/merged
• 🎯 In Focus / Active — Immediate next step (PR #2 of #542)
• 🔜 Next on Deck — Queued single-component PRs
• 📥 Backlog / Upcoming — Remaining PRs (VueSidebar intentionally deprioritized to last)

Multi-Phase Rollout Status (1 PR per Component / Family)

1. Phase 0: VuePopover Reference — ✅ Completed (#541 / a1d9c4d): Guarded trigger, title, content wrappers with v-if="$slots.<name>", kept <slot /> fallback, resolved core ARIA/focus when wrapped, and added specs + docs.
2. Phase 1: VueCopyButton Pilot — ✅ Completed (fix/542-vue-copy-button-named-slots): Added <slot /> fallback, added .ag-icon-slot::slotted(span) sizing in _CopyButton.ts, created VueCopyButton.spec.ts, and updated copybutton.md + CopyButtonExamples.vue.
3. Phase 2: Broken Bare-Slot Tags (VueTag & VueTagFx) — 🎯 In Focus / Active (fix/542-vue-tag-named-slots): Replace bare <slot name="close" /> in both wrappers with v-if="$slots.close" + slot="close", audit _Tag.ts close slot styling/ARIA when wrapped in <span>, add specs, and update docs/examples.
4. Phase 3: Unguarded & Invalid <slot slot="..."> Wrappers — 🔜 Next on Deck (4 separate PRs): VueHeader (logo), VueCollapsible (summary), VueImage (placeholder, error), and VueCard (media, header, footer).
5. Phase 4: Audit & Spec Pass (VueInput, TimelineItem, VueMenu, VueContentPagination) — 📥 Backlog / Upcoming (4 separate PRs): Verify named slot projection, add missing <slot /> fallbacks, locate VueContentPagination, and add Vitest specs + VitePress examples.
6. Phase 5: VueSidebar Navigation — 📥 Backlog / Upcoming (Final PR — Deprioritized): Fix 6 bare slots (ag-header, ag-header-start, ag-header-end, ag-header-toggle, ag-toggle-icon, ag-footer), audit _Sidebar.ts slot queries, and run responsive HITL check.

Standard Per-PR Methodical Checklist

1. Branch & Inspect: Cut fix/542-<component>-named-slots from master; inspect Vue<Component>.vue, core _<Component>.ts (querySelector, assignedElements, ::slotted(...)), existing .spec.ts, and v2/site/docs/components/<component>.md.
2. TDD Loop (TEST -> RED -> IMPL -> GREEN): Verify legacy slot="..." fallback, test <template #<slotname>> projection, verify core DOM/CSS behavior when slotted elements are wrapped, and ensure eslint (/* eslint-disable-line vue/no-deprecated-slot-attribute */), typecheck, and test pass.
3. Docs & Live VitePress Example: Update v2/site/docs/components/<component>.md and v2/site/docs/examples/<Component>Examples.vue to demonstrate <template #[slotname]>.
4. Mandatory HITL Spot Check: Run pnpm --filter agnosticui-core build and pnpm --filter agnosticui-website docs:dev, then verify rendering and interactions across light and dark modes before opening the PR.

Copy-Pasteable Prompt for Next Session

Read v2/lib/docs/NEXT_PROMPT.md first.
Phase 0 (VuePopover, #541) and Phase 1 (VueCopyButton) are complete. We are now starting Phase 2 of Issue #542: VueTag and VueTagFx (close slot).
Immediate Next Step:
1. Ensure fix/542-vue-copy-button-named-slots is merged and cut fix/542-vue-tag-named-slots from master.
2. Inspect VueTag.vue, VueTagFx.vue, _Tag.ts, _TagFx.ts, and v2/site/docs/components/tag.md.
3. Run TDD (TEST -> RED -> IMPL -> GREEN) for <template #close> and legacy slot="close" in VueTag.spec.ts and VueTagFx.spec.ts, update docs/examples, and pause for my HITL verification (pnpm --filter agnosticui-core build and pnpm --filter agnosticui-website docs:dev).