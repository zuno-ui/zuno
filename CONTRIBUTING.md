# Contributing to Zuno UI

Zuno UI is a React component library preparing for 0.1.0. Focused bug reports, fixes, documentation improvements and component proposals with a concrete use case are welcome. Follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report vulnerabilities through the [security policy](SECURITY.md), not a public issue.

## Before starting

Search existing issues and pull requests. For a new component, a new dependency or a change to the CLI's behavior, open a proposal before a large PR. Small fixes and documentation improvements can go directly to a PR.

Prefer Base UI primitives and native platform features over another abstraction or dependency. Every component must work in light and dark themes, be keyboard accessible and stay within its bundle budget.

## Local setup

Use Node 24 (the CI version) and Bun `1.3.2`. The monorepo uses Bun for its own dependencies; do not mix package managers inside the workspace.

```sh
git clone https://github.com/zuno-ui/zuno.git
cd zuno
bun install --frozen-lockfile
bun run build
bun run dev
```

Open `http://localhost:3000/components`. The site also serves the registry at `http://localhost:3000/r/{name}.json`. Contributors without write access should fork the repository and open a PR against `zuno-ui/zuno:main`.

| Command | What it does |
|---|---|
| `bun run build` | Typecheck, compile the CLI and generate the registry JSON in `apps/docs/public/r/`. |
| `bun run build:docs` | Static export of the website to `apps/docs/out/`. |
| `bun run test` | Check package installation, migration, releases and component behavior. |
| `bun run test:critical` | Exercise isolated flows on the static export in Chromium, Firefox and WebKit. |
| `bun run test:catalog` | Run axe on the compiled component pages in Chromium. |
| `bun run measure:bundle` | Incremental JS/CSS cost of each component. |
| `bun run registry:serve` | Serve the generated registry on port 4310 without the website. |

## Fixtures

`fixtures/react-vite` and `fixtures/next-app` install components through the CLI, the way a real project would, and render the same examples as the gallery. They never import `registry/` directly. To prepare them:

```sh
bun run build
bun run registry:serve
```

In another terminal, install every component into a fixture:

```sh
node packages/cli/dist/index.js init --cwd fixtures/react-vite --pm bun --registry 'http://127.0.0.1:4310/r/{name}.json'
for name in $(node -p "require('./registry.json').items.filter(i => i.type === 'registry:ui' || i.type === 'registry:component').map(i => i.name).join(' ')"); do
  node packages/cli/dist/index.js add "$name" --cwd fixtures/react-vite --pm bun
done
bun run dev:fixture:vite
```

Repeat with `--cwd fixtures/next-app` and run `bun run dev:fixture:next`. The Vite fixture uses port 5173 and the Next.js fixture uses 3001, so both can run next to the docs on 3000.

## Tests

`bun run test` builds the registry, packs the CLI once and serves the registry locally. It then creates four independent consumers (React + Vite and Next.js, each with npm and Bun) and runs `init`, `add`, idempotent re-runs and a production build in each. It checks `diff` and guarded `update` with local edits and older installations, installs every published entry, checks bundle budgets, theme token parity and contrast, and rejects missing components, cycles, unsafe paths and overwrites of edited files.

Run `bunx playwright install chromium firefox webkit` once before the first test run. The suite needs Node 24, Bun, network access to the npm registry and permission to start a local server. The Button browser test runs in isolated React 18 and 19 apps to check tooltip hover, popover placement, keyboard dismissal and link refs. Run it alone with `node --test tests/button-browser.test.mjs`. Keep manual keyboard, screen reader and hydration checks for UI changes.

For browser checks, run `bun run test:browser`, `bun run build:docs`, `bun run test:critical`, `node tests/browser/docs.mjs` and `bun run test:catalog`. The catalog test serves the static export inside Playwright, scans the whole document in both themes at 360 and 1440 pixels, and exercises interactive previews. Add a scenario in `tests/browser/catalog.mjs` when a component hides important content until interaction.

CI requires zero axe violations and zero incomplete results in the control, documentation and catalog checks. A failed interaction also fails CI. The same checks run on pull requests and before deployment. Run `node tests/browser/docs.mjs` after building the documentation to reproduce the extra interaction checks.

Pass component names to run a subset, for example `bun run test:catalog select dialog`. Add `--review` for detailed diagnostics. Both modes fail on either kind of axe finding. The failure report includes the component, width, theme, state, rule and first affected target. Contrast diagnostics include the computed color ratio for each target, or `null` when the colors cannot be resolved. For open popups, `passedBeforeOpen` records whether axe passed the same DOM element with the same text on the initial page. This comparison does not resolve the open-state result. Inspect overlays and clipping in the browser. The suite checks button names, table header associations and keyboard focus even after an axe warning disappears.

## Adding a component

A new component touches several places. Keep them in sync in the same PR:

1. The source in `registry/ui/` (Base UI based) or `registry/components/` (compositions).
2. Its entry in `registry.json`, with pinned npm dependencies and `@zuno/*` registry dependencies.
3. Its status and `kind` in `compatibility.json`. Budgets follow the kind: `base-ui` 5 kB JS / 1.5 kB CSS and `html-css` or `composition` 2 kB / 1 kB (incremental gzip). A component that wraps a third-party engine, such as Calendar on react-day-picker, uses `integration` and must declare its own `budget` and a `budgetNote` explaining the cost; add the engine as a pinned dependency, and set `upstream` in its catalog metadata so the docs link to the engine. A `composition` is measured without the Zuno UI components it imports (they have their own budgets), so its 2 kB covers only the code it adds; the first-install figure still reports the full cost.
4. Its metadata and examples in `packages/showcase/src/catalog-meta.ts` and the matching renderers in `packages/showcase/src/catalog.tsx`.
5. The component in the `ui` object of `apps/docs/src/components/gallery.tsx` and both `fixtures/*/src/demo.tsx`, plus its type in `DemoComponents`.

Then run `bun run build`, `bun run test` and check the component page in light and dark themes with the keyboard only.

## Pull requests

1. Create a short-lived branch from `main`, such as `fix/select-focus` or `feat/combobox`.
2. Keep the change focused. For a behavior fix, add a regression test.
3. Run `bun run build` and `bun run test`, and state any check you could not run.
4. Complete the PR template.

Use a Conventional Commit title, for example `fix(dialog): return focus to the trigger`. PRs are squash-merged.

## Releases

The website and registry deploy from `main`. The `0.1.0-beta.0` preparation commit keeps the alpha site live until the first beta version PR merges. The CLI uses [Changesets](https://github.com/changesets/changesets).

- For changes to the CLI or the bundled catalog (`registry/`, `registry.json` or its generator), run `bun run changeset` and select `zunoui`. Include the changeset in the PR so the next npm package includes the change. Site-only changes deploy separately. Follow the [compatibility policy](docs/compatibility.md).
- Automation opens a "chore: release zunoui" PR with the version bump and changelog. Merging it publishes to npm from GitHub Actions with Trusted Publishing, only after the registry deploy succeeds; it then tags the commit and creates a GitHub Release with that version's changelog notes.
- The repository is in `beta` prerelease mode (`.changeset/pre.json`). Versions numbered `0.1.0-beta.N` use the opt-in `beta` tag on npm. The release PR removes applied changesets; the history lives in the CHANGELOG, Git tags and GitHub Releases. See the [Changesets guide](.changeset/README.md) for details.
- The public URL lives in `registry.json` (`homepage`) and in the CLI's default endpoint; `tests/site.test.mjs` keeps them in sync.

Do not change package versions or publish as part of an unrelated PR. Contributions are licensed under the repository's [MIT license](LICENSE).
