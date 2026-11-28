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

## Immediate Next Micro-Task: Phase 4 — Task 4.4

- Task 4.4: Document the three-step contributor setup (installing/activating pnpm@12.23.0, installing at root via pnpm install, and building via Turborepo) in the contributor guide and repository overview.
- Verification Gate: Review updated Markdown guides against a fresh checkout walkthrough and confirm zero leftover npm-workspace/tarball instructions in repo-level docs.

Execution reminder: Never edit or commit outside task/pnpm_monorepo. Complete Task 4.4, verify it, and obtain human approval before proceeding.
