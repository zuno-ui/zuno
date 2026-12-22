<a href="https://zunoui.dev"><img src="apps/docs/public/zuno-ui.jpg" width="100%" alt="Zuno UI — Your UI. Your code. A modular controller with an orange Z key, a dial and a slider."></a>

<p align="center">
  <a href="https://zunoui.dev/docs"><strong>Get started</strong></a> &nbsp; · &nbsp;
  <a href="https://zunoui.dev/components">Components</a> &nbsp; · &nbsp;
  <a href="https://zunoui.dev/create">Theme builder</a> &nbsp; · &nbsp;
  <a href="https://github.com/zuno-ui/zuno/discussions">Discussions</a>
</p>
<p align="center">
  <a href="https://www.npmjs.com/package/zunoui"><img alt="npm version" src="https://img.shields.io/npm/v/zunoui?label=npm&amp;color=ff4900&amp;labelColor=202020"></a>
  <a href="https://www.npmjs.com/package/zunoui"><img alt="Monthly npm downloads" src="https://img.shields.io/npm/dm/zunoui?color=444444&amp;labelColor=202020"></a>
  <a href="https://github.com/zuno-ui/zuno/actions/workflows/release.yml"><img alt="Build and release status" src="https://img.shields.io/github/actions/workflow/status/zuno-ui/zuno/release.yml?branch=main&amp;label=build&amp;labelColor=202020"></a>
  <a href="tsconfig.json"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-202020?logo=typescript&amp;logoColor=white"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-444444?labelColor=202020"></a>
</p>

**Zuno UI** is an open-source React component library built with TypeScript, [Base UI](https://base-ui.com) and Tailwind CSS v4. Pick a component and the CLI copies its source into your project. You can change the markup, styling and behavior right where you use it.

[Try the playground →](https://zunoui.dev/#landing-components)

<a href="https://zunoui.dev/#landing-components">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/components-dark.png">
    <img alt="A button, two switches, a slider and a group of avatars in the component playground" src=".github/assets/components-light.png" width="100%">
  </picture>
</a>

## Quick start

The examples target the opt-in npm `beta` channel for 0.1.0. Use `@latest` for the current alpha until `@beta` is published. The stable 0.1.0 release will take over `latest`.

Start in a Next.js or Vite project with React, TypeScript, Tailwind CSS v4 and **Node.js 22+**. Map `@/*` to `./src/*` or `./*` in `tsconfig.json`.

```sh
npx zunoui@beta init
npx zunoui@beta add button
```

Import the local file and use it in your app.

```tsx
import { Button } from "@/components/ui/button"

export function ProjectActions() {
  return <Button>Create project</Button>
}
```

Open `components/ui/button.tsx` under your configured alias to make your first edit. The CLI supports npm, Bun, pnpm and Yarn. [Using an existing theme?](https://zunoui.dev/docs#existing)

## Explore the library

- 91 components: 58 UI primitives and controls, plus 33 components for common flows like [switching workspaces](https://zunoui.dev/components/workspace-switcher) and [confirming actions](https://zunoui.dev/components/confirm-action).
- Two [installable blocks](https://zunoui.dev/docs/blocks) compose the app shell and dashboard. [Optional integrations](https://zunoui.dev/docs/integrations) cover React Hook Form and Sonner.
- Each [component page](https://zunoui.dev/components) includes live examples, source code, API details and accessibility notes. Dependencies vary by component. [Calendar](https://zunoui.dev/components/calendar), for example, uses `react-day-picker`.
- The [CLI](packages/cli/README.md) bundles the official catalog in releases after `0.1.0-alpha.7`. The [live Button entry](https://zunoui.dev/r/button.json) reflects the latest website deploy. [Pin your catalog and migrate from alpha](docs/compatibility.md).

## Upgrading from Base UI 1.8

The current registry requires `@base-ui/react` 1.10.0 or a compatible later 1.x release for Base UI components. Update the dependency in your app before updating copied files. Run `npx zunoui@beta diff password-input` to review the changes to both PasswordInput and Input. Keep the shared `inputStyles` export when merging local styles.

Listbox, the PasswordInput primitive and optional filtering in Select and DropdownMenu use Base UI preview APIs. The ZUNO wrappers have their own stability status in [the inventory](compatibility.json). See the [December control review](docs/reviews/2026-12-20-controls.md) for supported behavior, bundle costs and accessibility checks.

## Your style. Your system.

Pick a palette, font and corner radius in the [theme builder](https://zunoui.dev/create). Preview the result on real components in light and dark mode, then copy the CSS into your project.

<p align="center">
  <a href="https://zunoui.dev/create">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/theme-dark.png">
      <img src=".github/assets/theme-light.png" width="640" alt="Zuno orange applied to a notifications panel with switches and a save button">
    </picture>
  </a>
</p>

## Review updates

Commit `zuno.lock.json` alongside your components. Compare your copy with the registry before updating.

```sh
npx zunoui@beta diff button
npx zunoui@beta update button
```

The CLI checks the recorded file fingerprints and stops if you edited a component locally. [Learn how to merge changes](packages/cli/README.md#troubleshooting).

**Beta preparation** · APIs, components and configuration may change before 1.0. [Roadmap](ROADMAP.md) · [CLI changelog](packages/cli/CHANGELOG.md)

## Community

[Show what you built](https://github.com/zuno-ui/zuno/discussions/categories/show-and-tell) or [ask a question](https://github.com/zuno-ui/zuno/discussions/categories/q-a). When sharing a project, include a screenshot or demo and tell us which component you changed and why.

For a first contribution, pick a [good first issue](https://github.com/zuno-ui/zuno/labels/good%20first%20issue) and follow the [setup guide](CONTRIBUTING.md). You can also [report a bug or propose a component](https://github.com/zuno-ui/zuno/issues/new/choose).

<details>
<summary>Repository map</summary>

| Directory | Contents |
| --- | --- |
| [registry](registry) | Component source installed by the CLI |
| [packages/cli](packages/cli) | The `zunoui` installer |
| [apps/docs](apps/docs) | Website, docs and public registry |
| [packages/showcase](packages/showcase) | Examples shared by the gallery and test apps |
| [fixtures](fixtures) | Vite and Next.js projects for installation tests |

</details>

[MIT license](LICENSE) · [Code of conduct](CODE_OF_CONDUCT.md) · [Report a vulnerability privately](SECURITY.md)
