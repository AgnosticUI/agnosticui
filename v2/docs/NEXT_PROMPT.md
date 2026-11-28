# Next Session Prompt — AgnosticUI Monorepo Migration (Issue #535)

Follow `v2/v2/docs/PRD_MONOREPO.md` strictly with zero-drama, human-in-the-loop verification gates:

- Git Branch: Work exclusively on the active topic branch `task/pnpm_monorepo`. Verify `git branch --show-current` equals `task/pnpm_monorepo` before making any edits or commits.
- Execute one micro-task at a time. Never batch multiple tasks or jump ahead without running the task's Verification Gate and receiving explicit human sign-off.
- Output complete file blocks only when creating or updating configuration files (no partial diffs or placeholders).
- Keep `v2/examples/*` and `v2/playbooks/**` strictly excluded from `pnpm-workspace.yaml` to prevent duplicate `"agnosticui-core"` workspace name collisions.
- Redirect all CLI verification output to `~/Downloads/context.txt` using compact single-line commands.
- Upon human sign-off of each task, mark its checkbox `- [x]` in `v2/v2/docs/PRD_MONOREPO.md` and commit cleanly to `task/pnpm_monorepo`.

## Verified Baseline

- Repository: `AgnosticUI/agnosticui` (GitHub Issue #535: `chore(monorepo): adopt pnpm workspaces and Turborepo for v2 architecture`).
- Active Topic Branch: `task/pnpm_monorepo`.
- Environment Note: pnpm@12.23.0 is installed globally and pinned in root package.json.
- Canonical Workspace Scope: 13 first-class v2 packages:
  - `v2/theme-registry`
  - `v2/lib`
  - `v2/cli`
  - `v2/mcp-server`
  - `v2/site`
  - `v2/a2ui/catalog`
  - `v2/a2ui/renderers/{lit,react,vue}`
  - `v2/a2ui/demos/support-center/{shared,lit,react,vue}`
- Blueprint: `v2/v2/docs/PRD_MONOREPO.md`.

## URL Preservation Rule

Never emit full HTTP/HTTPS URLs inside code blocks meant for existing files. Use deterministic single-line Node commands to mutate existing files in place and verify with git diff.

## Immediate Next Micro-Task: Phase 2 — Task 2.2

- Task 2.2: Replace "agnosticui-core": "file:../lib/agnosticui-core-2.0.0-alpha.33.tgz" in v2/site/package.json with "agnosticui-core": "workspace:^", add "build": "vitepress build docs" to v2/site/package.json, configure vite.optimizeDeps.exclude: ['agnosticui-core'] in v2/site/docs/.vitepress/config.*, and update v2/site/README.md to remove tarball/pack instructions.
- Verification Gate: Run pnpm --filter agnosticui-website build and verify dev mode (pnpm --filter agnosticui-website docs:dev) reflects rebuilt v2/lib changes without npm pack.

Execution reminder: Never edit or commit outside task/pnpm_monorepo. Complete Task 2.2, verify it, and obtain human approval before proceeding.
