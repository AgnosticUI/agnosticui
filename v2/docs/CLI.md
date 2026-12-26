# agnosticui-cli

CLI for AgnosticUI Local - The UI kit that lives in your codebase.

> **See also:** User-facing README at [`v2/cli/README.md`](../cli/README.md)

## Monorepo Context (pnpm + Turborepo)

`agnosticui-cli` (`v2/cli`) and `agnosticui-core` (`v2/lib`) are canonical workspace packages in the root `pnpm-workspace.yaml`.

- **Install dependencies once at the repository root** (`pnpm install`) — never run `npm install` inside `v2/cli` or `v2/lib`.
- **Run workspace commands from the repository root** using `pnpm --filter agnosticui-cli <script>`.
- **Standalone consumer test directories** (`v2/examples/*`, `v2/qa_workspace/*`, `/tmp/*`) are intentionally **excluded** from `pnpm-workspace.yaml` so they behave like real external user projects consuming `.tgz` tarballs or published npm packages.

## Development Setup

### Build & Test the CLI (from Repository Root)

```bash
pnpm --filter agnosticui-cli build      # Compile TypeScript to v2/cli/dist/
pnpm --filter agnosticui-cli test       # Run Vitest unit tests
pnpm --filter agnosticui-cli typecheck  # Run TypeScript type-checking
```

### Using the QA Verification Script

The process of creating an isolated consumer test project is encapsulated in `qa-verify.js`:

Move the last run if you want to preserve it:

```shell
mv v2/qa_workspace/lit-test v2/qa_workspace/lit-test-v1
```

Or remove the workspace completely:

```shell
rm -rf v2/qa_workspace/ # Optionally cleanup last run
```

Create a new consumer test project (for Lit in this case):

```shell
./v2/cli/scripts/qa-verify.js --framework lit
```

### Test Locally with Tarballs

Because `agnosticui-cli` ejects files into standalone consumer projects, testing end-to-end ejection uses local `.tgz` tarballs:

1. **Build the `v2/lib` reference tarball first:**

   ```bash
   (cd v2 && ./scripts/build-local-tarball.sh)
   ```

   **Note:** The tarball is written to `v2/dist/agnosticui-local-v{VERSION}.tar.gz` where `VERSION` comes from `v2/lib/package.json`.

2. **Build and pack the CLI for local testing:**

   ```bash
   pnpm --filter agnosticui-cli build
   pnpm --filter agnosticui-cli pack --pack-destination v2/cli
   # Creates: v2/cli/agnosticui-cli-VERSION.tgz
   ```

   Then in your standalone test project (e.g., `v2/examples/vue-test` or `/tmp/test-app`):

   ```bash
   cd /path/to/your/test/project
   npm install /path/to/agnosticui/v2/cli/agnosticui-cli-VERSION.tgz

   # Initialize (replace VERSION with the version from v2/lib/package.json)
   npx ag init --framework vue --tarball /path/to/agnosticui/v2/dist/agnosticui-local-vVERSION.tar.gz
   # Or, if already initialized, update the reference library:
   # npx ag sync --tarball /path/to/agnosticui/v2/dist/agnosticui-local-vVERSION.tar.gz
   npx ag add button input
   npx ag list
   ```

## Commands

### `ag init`

Initialize AgnosticUI Local in your project.

**Options:**

- `-f, --framework <framework>` - Framework to use (react, vue, lit, svelte)
- `-p, --components-path <path>` - Path where components will be generated (default: `./src/components/ag`)
- `-t, --tarball <path>` - Path to local tarball (for development)

**Example:**

```bash
ag init --framework react --components-path ./src/components/ag
```

### `ag add <components...>`

Add one or more components to your project.

**Options:**

- `--force` - Overwrite existing components

**Examples:**

```bash
# Add a single component
ag add button

# Add multiple components
ag add button input checkbox

# Overwrite existing
ag add button --force
```

### `ag list`

List all available components and show which ones are already added to your project.

**Example:**

```bash
ag list
```

### `ag sync`

Update the reference library from a tarball (useful during local development).

**Options:**

- `-t, --tarball <path>` - Path to tarball (overrides path from config)

**Examples:**

```bash
# Use tarball path from config
ag sync

# Override with specific tarball
ag sync --tarball /path/to/new/agnosticui-local-v0.0.2.tar.gz
```

**What it does:**

1. Reads tarball path from `agnosticui.config.json` (or uses `--tarball` flag)
2. Shows confirmation with tarball path and version
3. Extracts tarball to `./agnosticui/` (overwrites reference library)
4. Updates CSS tokens in `{componentsPath}/styles/`
5. Updates config with new tarball info and timestamp

**Your components are never touched** - only the reference library is updated.

**Typical workflow:**

```bash
# Rebuild the local reference tarball from repository root
(cd v2 && ./scripts/build-local-tarball.sh)

# Sync in your standalone project
cd /path/to/your-project
npx ag sync
```

## How It Works

1. **`ag init`** extracts the AgnosticUI reference library to `./agnosticui/` and creates a config file (saves tarball path for sync)
2. **`ag add`** copies both the `core/` and framework-specific directories (e.g., `react/`) from the reference library to your project
3. **`ag sync`** updates the reference library by re-extracting from the tarball (your components remain untouched)
4. Components are fully yours to customize - they're copied, not linked

## Project Structure After Init

```text
your-project/
├── agnosticui/                    # Reference library
│   ├── lib/
│   │   ├── dist/                  # Built components
│   │   └── src/                   # Source files
│   ├── tokens/                    # Design tokens
│   ├── docs/                      # Documentation
│   └── components.json            # Component registry
├── src/
│   └── components/
│       └── ag/                    # Your components (customizable)
│           ├── Button/
│           │   ├── core/          # Core Web Component
│           │   └── react/         # React wrapper
│           └── Input/
│               ├── core/
│               └── react/
└── agnosticui.config.json         # CLI configuration
```
## How Package Resolution Works

The CLI uses a **two-tier resolution strategy** to find the AgnosticUI core library:

### 1. Local Development Mode (Priority)

When developing locally, the CLI first checks for a tarball at:

```text
../../dist/agnosticui-local-v2.0.0-alpha.tar.gz
```

This allows testing changes without publishing to NPM.

### 2. Production Mode (NPM Registry)

If no local tarball is found, the CLI downloads from NPM:

```bash
npm pack agnosticui-core@${version}
```

**Package Names:**

- **Development tarball**: `agnosticui-local-v*.tar.gz` (built locally)
- **NPM package**: `agnosticui-core` (published to registry)

### Usage Examples

**Local Development:**

```bash
# Build local tarball first from repository root
(cd v2 && ./scripts/build-local-tarball.sh)

# Use in standalone test project
npx ag init --framework react --tarball /path/to/agnosticui/v2/dist/agnosticui-local-v2.0.0-alpha.tar.gz
```

**Production (After Publishing):**

```bash
# Downloads agnosticui-core@alpha from NPM
npx ag init --framework react

# Or specify a version
npx ag init --framework react --version latest
npx ag init --framework react --version 2.0.0
```

## Publishing New Alpha Releases

> **CRITICAL (`workspace:^` Safety):** Always publish workspace packages using **`pnpm --filter <pkg> publish`**, NEVER raw `npm publish`. `pnpm publish` automatically rewrites internal `"workspace:^"` dependencies into real semantic version ranges in the published `package.json`, whereas `npm publish` would leave invalid `"workspace:^"` strings in the registry manifest.

### 1. Bump Version in `package.json` & `src/cli.ts`

```bash
# Bump alpha prerelease versions in v2/lib/package.json and v2/cli/package.json
pnpm --filter agnosticui-core exec npm version prerelease --preid=alpha
pnpm --filter agnosticui-cli exec npm version prerelease --preid=alpha

# IMPORTANT: Also update the hardcoded version string in v2/cli/src/cli.ts to match v2/cli/package.json
```

### 2. Build and Test Both Packages (from Repository Root)

```bash
# Build & test core library (automatically builds @agnosticui/theme-registry first via Turborepo)
pnpm --filter agnosticui-core build
pnpm --filter agnosticui-core test
pnpm --filter agnosticui-core typecheck

# Build & test CLI
pnpm --filter agnosticui-cli build
pnpm --filter agnosticui-cli test
pnpm --filter agnosticui-cli typecheck
node v2/cli/dist/cli.js --version  # Verify new version prints cleanly
```

### 3. Inspect Packed Tarballs (Verify `workspace:^` Resolution)

```bash
# Pack core library and inspect contents + manifest
pnpm --filter agnosticui-core pack --pack-destination v2/lib
tar -tzf v2/lib/agnosticui-core-*.tgz
tar -xzf v2/lib/agnosticui-core-*.tgz -O package/package.json | grep -E '"(version|@agnosticui/theme-registry)"'

# Pack CLI and inspect contents
pnpm --filter agnosticui-cli pack --pack-destination v2/cli
tar -tzf v2/cli/agnosticui-cli-*.tgz
```

### 4. Verify in Standalone Test Projects

Test in `v2/examples/{lit|react|vue}-test` (these are standalone consumer apps excluded from the pnpm workspace):

```bash
cd v2/examples/react-test  # or lit-test, vue-test
npm uninstall agnosticui-cli
npm install ../../cli/agnosticui-cli-VERSION.tgz
npx ag sync --tarball ../../lib/agnosticui-core-VERSION.tgz
npx ag add button --force  # Test component addition
npm run dev                # Verify it renders cleanly
```

*(Clean up any generated `.tgz` files in `v2/lib/` and `v2/cli/` before committing.)*

### 5. Commit & Push Version Bump

```bash
git add v2/lib/package.json v2/cli/package.json v2/cli/src/cli.ts
git commit -m "chore: bump version to 2.0.0-alpha.X"
git push origin master
```

### 6. Publish to npm

**Publish Core Library:**

```bash
LIB_VERSION=$(node -p "require('./v2/lib/package.json').version")
echo "Preparing to publish agnosticui-core@$LIB_VERSION"

# Final dry-run check (verifies resolved manifest)
pnpm --filter agnosticui-core publish --dry-run --tag alpha --no-git-checks

# Publish! (May require npm login first)
pnpm --filter agnosticui-core publish --tag alpha --no-git-checks

# Point 'latest' dist-tag to this alpha version
# (Required so users get this version with: npm install agnosticui-core)
npm dist-tag add agnosticui-core@$LIB_VERSION latest

# Verify dist-tags (may take 1-2 minutes to propagate)
npm dist-tag ls agnosticui-core
```

*(Note: `agnosticui-website` links to `agnosticui-core` via `"workspace:^"`, so no version bump is needed in `v2/site/package.json`.)*

**Publish CLI:**

```bash
CLI_VERSION=$(node -p "require('./v2/cli/package.json').version")
echo "Preparing to publish agnosticui-cli@$CLI_VERSION"

# Dry-run check
pnpm --filter agnosticui-cli publish --dry-run --tag alpha --no-git-checks

# Publish!
pnpm --filter agnosticui-cli publish --tag alpha --no-git-checks

# Point 'latest' dist-tag to this alpha version
npm dist-tag add agnosticui-cli@$CLI_VERSION latest

# Verify dist-tags
npm dist-tag ls agnosticui-cli
```

### 7. Verify Publications

```bash
npm info agnosticui-core
npm info agnosticui-cli

# Visit on web
open https://www.npmjs.com/package/agnosticui-core # AgnosticUI Core on NPM
open https://www.npmjs.com/package/agnosticui-cli # CLI on NPM
```

### 8. Test Published Packages

**CRITICAL: Follow these steps to verify the published package works correctly in a fresh environment**

#### Wait for NPM Propagation

Wait 1-2 minutes for NPM to propagate the package globally.

#### Verify in a Fresh Environment

```bash
# Create a completely fresh test directory outside the monorepo
TMP_DIR=$(mktemp -d /tmp/test-agui-npm-XXXXXX)
cd "$TMP_DIR"
npm init -y

# Test global installation
npm install -g agnosticui-cli@alpha

# Verify CLI is available
ag --version  # Should show current version

# CRITICAL TEST: Initialize WITHOUT --tarball flag
# This forces NPM download of agnosticui-core
ag init --framework react

# Verify the package was downloaded
ls -la agnosticui/  # Should contain extracted library

# Add a component
ag add button

# Verify component files exist
ls -la src/components/ag/Button/
```

#### Test with npx (No Global Install)

```bash
TMP_NPX_DIR=$(mktemp -d /tmp/test-npx-XXXXXX)
cd "$TMP_NPX_DIR"
npm init -y

# CRITICAL: This should work without ANY prior installation
npx agnosticui-cli@alpha init --framework vue
npx agnosticui-cli@alpha add button input
```

#### Verification Checklist

After publishing, verify:

- [ ] `npm info agnosticui-cli` shows correct version
- [ ] `npm info agnosticui-core` shows correct version
- [ ] `ag init` downloads from NPM (without --tarball flag)
- [ ] Fresh install in `/tmp` directory works
- [ ] `npx agnosticui-cli@alpha init` works without global install
- [ ] Components are correctly copied to project
- [ ] Config file is created properly

## Quick Reference

```bash
# Build and pack locally (from repository root)
pnpm --filter agnosticui-core build && pnpm --filter agnosticui-core pack --pack-destination v2/lib
pnpm --filter agnosticui-cli build && pnpm --filter agnosticui-cli pack --pack-destination v2/cli

# Publish core library
LIB_VERSION=$(node -p "require('./v2/lib/package.json').version")
pnpm --filter agnosticui-core publish --tag alpha --no-git-checks
npm dist-tag add agnosticui-core@$LIB_VERSION latest

# Publish CLI
CLI_VERSION=$(node -p "require('./v2/cli/package.json').version")
pnpm --filter agnosticui-cli publish --tag alpha --no-git-checks
npm dist-tag add agnosticui-cli@$CLI_VERSION latest

# Test in fresh environment
cd "$(mktemp -d /tmp/test-agui-XXXXXX)" && npm init -y
npx agnosticui-cli@alpha init --framework vue
npx agnosticui-cli@alpha add button
```

## Troubleshooting

### "Failed to download agnosticui-core from NPM"

```bash
# Check if package is published
npm info agnosticui-core@alpha

# Check if you can manually download it
npm pack agnosticui-core@alpha
tar -tzf agnosticui-core-*.tgz  # Should show package contents
```

### CLI not found after global install

```bash
# Check install location
npm list -g agnosticui-cli

# Verify bin path
npm bin -g

# Reinstall
npm uninstall -g agnosticui-cli
npm install -g agnosticui-cli@alpha
```

### dist-tag not updating

```bash
# Check current tags
npm dist-tag ls agnosticui-core

# Force update
npm dist-tag add agnosticui-core@VERSION latest

# Wait a minute and verify
npm info agnosticui-core
```

## Development Notes

- All file operations preserve the structure: `core/` + `framework/`
- Always run workspace builds/tests from the repository root with `pnpm --filter agnosticui-cli ...`
- Remember to rebuild (`pnpm --filter agnosticui-cli build`) and repack after making CLI changes
- The temp download directory `.tmp-ag-download` is automatically cleaned up after init
- Always update `v2/cli/src/cli.ts` version when bumping `v2/cli/package.json`
