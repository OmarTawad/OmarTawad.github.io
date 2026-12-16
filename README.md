# OmarTawad.github.io

Personal brand, engineering portfolio and professional website of Omar Awad.

## Local development

Use Node 24.24.0 from .node-version and npm 11 (tested with 11.21.3). The engines field is advisory. Check both versions before installation. An uninitialized PowerShell can resolve system Node 20 even when fnm lists 24 as default. From the checkout with the pinned version installed, initialize only this session.

```powershell
fnm env --shell powershell | Out-String | Invoke-Expression
fnm use
fnm current
node --version
npm.cmd --version
```

For noninteractive PowerShell run each command under the exact pin without a profile or PATH edit.

```powershell
$pin = (Get-Content -Raw .node-version).Trim()
fnm exec --using=$pin node --version
fnm exec --using=$pin npm.cmd --version
fnm exec --using=$pin npm.cmd ci --ignore-scripts --no-audit
fnm exec --using=$pin npm.cmd exec --offline -- playwright install chromium --only-shell
fnm exec --using=$pin npm.cmd run validate
```

Equivalent commands in an initialized shell follow. CI reads the same pin with setup-node and caches npm downloads. Both environments disable install scripts and separate audit from installation. Run `npm audit --json` for dependency review. The earlier --prefer-offline flag only favored cached packages. Linux CI adds --with-deps for system libraries. The npm offline option limits CLI resolution to installed packages. Playwright still downloads its browser when missing.

```sh
npm ci --ignore-scripts --no-audit
npm exec --offline -- playwright install chromium --only-shell
npm run validate
```

Use `npm run dev` for editing. Stop with Ctrl+C before preview or tests. `npm run build` writes dist. `npm run preview` serves that build. Both use http://127.0.0.1:4321/ by default. Leave the port free for Playwright.

- `npm run check` checks Astro and TypeScript.
- `npm run lint` runs ESLint.
- `npm run format` rewrites project files. `npm run format:check` checks without writing.
- `npm test` runs Vitest once. `npm run test:e2e` manages preview for a previously built site and checks Chromium with Axe.
- `npm run validate` chains checks, lint, formatting verification, unit tests, build and browser tests. Review `npm audit` separately.

Read [the operating contract](AGENTS.md), [progress](docs/PROGRESS.md) and [architecture](docs/ARCHITECTURE.md) before changes. The placeholder stays local. CI has no deployment job.
