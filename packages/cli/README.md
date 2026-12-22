# Zuno UI CLI

Install editable React components from [Zuno UI](https://zunoui.dev). The CLI copies TypeScript source files into your project, where you can change their styles and behavior. Components use [Base UI](https://base-ui.com) and Tailwind CSS v4.

[Documentation](https://zunoui.dev/docs) · [Components](https://zunoui.dev/components) · [Theme builder](https://zunoui.dev/create) · [GitHub](https://github.com/zuno-ui/zuno)

This is the opt-in Zuno UI beta. The API and component set may change before `1.0.0`.

## Requirements

- Node.js 22 or later.
- React with Next.js or Vite, TypeScript and Tailwind CSS v4 already configured.
- An `@/*` path alias pointing to `./src/*` or `./*` in `tsconfig.json`.
- npm, Bun, pnpm or Yarn. The CLI detects one lockfile; use `--pm` if detection is ambiguous.

## Start

Run these commands from your app's root:

```sh
npx zunoui@beta init
npx zunoui@beta add button
npx zunoui@beta add field
```

`init` writes `components.json`, a `cn` utility if one is absent, and a theme import in your Tailwind CSS entry. A project without a theme gets the Zuno UI Neutral preset; a project with an existing theme keeps it and receives only the complementary `--zuno-*` tokens. Zuno UI uses your app's existing light/dark convention; it does not install a theme switcher.

`add` copies the requested component and its registry dependencies, then adds missing compatible npm dependencies. Import the copied source from the configured alias:

```tsx
import { Button } from "@/components/ui/button"

<Button type="submit">Save</Button>
```

Browse component names, examples, API details and accessibility notes at [zunoui.dev/components](https://zunoui.dev/components).

## Commands

| Command | Effect |
| --- | --- |
| `zunoui init` | Configure Zuno UI in an existing project; preserve existing settings and refuse conflicting files. |
| `zunoui add <name>` | Copy a component and dependencies. Refuses to replace different existing files. |
| `zunoui diff <name>` | Compare the selected catalog with installed files. Does not change the project or install packages. |
| `zunoui update <name>` | Replace files only when they still match the copies recorded by Zuno UI. Refuses local edits and untracked files. |

All commands accept `--cwd <path>` to target a project from another directory and `--registry <URL/{name}.json>` to use a registry endpoint. `init` also accepts `--css <path>`; use `--pm npm|bun|pnpm|yarn` when the lockfile does not identify a single manager. After `init`, the registry URL is recorded in `components.json`; later commands reject a different `--registry` value.

## Review and update components

`add` and `init` record a SHA-256 fingerprint of each copied registry file in `zuno.lock.json`. Commit this file with your component source. It records fingerprints, not component contents or theme values. A configured `cn` utility that belonged to your project is not tracked or overwritten.

```sh
npx zunoui@beta diff button
npx zunoui@beta update button
```

`diff` shows the installed and registry versions, including files required by the component and npm dependencies that would be added or need attention. `update` checks every affected file before writing any of them. A file with local edits, a locally deleted tracked file, or an older copied file without a lock entry that differs from the registry stops the update. Zuno UI never uses a force flag to discard edits. Resolve differences manually, then run `add <name>` once every affected file matches the registry version to start tracking them again. New registry files can be added when their destination is free. Changes to `components.json`, your theme and consumer-owned utilities remain yours.

## Pin a catalog

This package includes the official registry. Pin the CLI to keep the component source, shared helpers and themes reproducible between website deployments.

```sh
npm install --save-dev --save-exact zunoui@beta
npx zunoui --version
npx zunoui diff button
npx zunoui update button
```

Commit your npm lockfile and use `npx zunoui` without `@latest`. Upgrade the exact CLI dependency when you want to review a newer catalog. Installing the CLI alone leaves existing components untouched. Missing npm dependencies may still require network access.

Projects initialized with `0.1.0-alpha.7` can keep their configuration and fingerprints. The canonical `https://zunoui.dev/r/{name}.json` entry selects the packaged catalog for Zuno commands. Other clients still see the live site. Custom URLs keep using the network. See the [compatibility policy and migration guide](https://github.com/zuno-ui/zuno/blob/main/docs/compatibility.md).

## Existing themes and shadcn

Zuno UI can live beside shadcn components. Set `aliases.ui` in `components.json` to `@/components/zuno` **before** adding a component whose filename is already under `@/components/ui`:

```json
{
  "aliases": {
    "components": "@/components",
    "ui": "@/components/zuno",
    "utils": "@/lib/utils"
  }
}
```

Keep your existing shadcn `cn` utility and semantic theme variables. `init` preserves them and imports `zuno-tokens.css` for the additional Zuno UI roles. The complementary tokens include `.dark` values. If your app uses another dark-mode selector, scope those roles to match it. The CLI reports file, path and dependency conflicts; it does not silently replace existing components.

## Troubleshooting

- `Run zunoui init first`: initialize the project before `add`, `diff` or `update`.
- `Pass --pm ...`: the project has no identifiable lockfile or has conflicting package-manager markers.
- `Conflict`: `add` found a different file at the destination. Choose a separate `aliases.ui` path or review it with `diff`.
- `No baseline` or `Locally modified`: `update` cannot prove the file is unchanged since installation. Review with `diff`, merge manually and use `add` to track the matching result.
- `Check the ... version`: the declared or installed dependency is outside the compatible range. Install a compatible version before retrying.

Zuno UI refuses writes outside the project and through symbolic links. Remote registries require HTTPS, with HTTP permitted only for localhost development.

## Release model

Alpha releases currently use the npm `latest` tag. The beta uses `beta` for opt-in testing. The first stable release will take over `latest`. See the [repository](https://github.com/zuno-ui/zuno) for contribution and release details.

MIT. See [LICENSE](./LICENSE).
