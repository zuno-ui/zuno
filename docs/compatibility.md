# Compatibility and migration to 0.1

Zuno ships editable source. Commit the copied files, `components.json`, `zuno.lock.json`, your theme and your package manager lockfile together. A project can keep its existing copies while the CLI and gallery evolve.

## Release policy

The first release without a prerelease suffix is planned for `0.1.0`. During the 0.x series, patch releases preserve documented behavior. A minor release may introduce an incompatible change. We will flag it in the changelog, identify affected components and shared files, show the replacement and document how to migrate. When possible, we will keep the old name as a deprecated alias for at least one minor release. Alpha and beta releases may change between builds. The 1.0 milestone will establish the longer-term API contract.

| Surface | What an incompatible change looks like |
| --- | --- |
| Stable components | Removing a documented export, requiring a new prop, narrowing an accepted value, changing a callback payload, form value or keyboard interaction |
| Themes | Removing or renaming a documented token, changing its meaning or requiring a different theme selector |
| Project files | Dropping an alias, changing a destination or requiring a new configuration or fingerprint format without reading the previous one |
| CLI | Removing a command or flag, changing its default write behavior, weakening conflict checks or raising the minimum runtime version |

Internal markup, Tailwind class ordering, human-readable console text and undocumented upstream props may evolve. Bug fixes can change appearance, including contrast and focus indicators. A migration that affects user files must have a read-only review path, explicit steps and a test covering an existing installation.

## Pin the catalog

Starting with the first CLI release after `0.1.0-alpha.7`, each npm package contains its official registry, including themes, utilities and transitive components. Pin an exact CLI release that includes this feature. For example, once the beta is published, run the following in your app.

```sh
npm install --save-dev --save-exact zunoui@0.1.0-beta.1
npx zunoui --version
npx zunoui diff button
```

Use the local CLI for every command and commit the package manifest and lockfile. An explicit `@latest` selects a moving release. The canonical URL in `components.json` stays usable by shadcn clients, which still see the live website. Other registry URLs follow their own version policies. A pinned Zuno catalog does not freeze an application's npm dependency ranges.

## Upgrade from 0.1.0-alpha.7

1. Start from a clean commit. Install the target CLI as above. Keep the existing `components.json` and `zuno.lock.json`. An initialized project can go straight to `diff`.
2. Run `npx zunoui diff button` for each component you use, substituting its registry name. Review shared dependencies too. For example, PasswordInput shares Input styles. Review `diff tokens` and, if you use the Neutral preset, `diff theme` separately.
3. Resolve incompatible npm dependencies first. For the current catalog, use the tested `@base-ui/react@1.10.0` when you rely on preview controls. Check the existing package lock before changing versions.
4. Use `npx zunoui update button` on unchanged files. A conflicting local edit, missing baseline for a different file or local deletion stops the update. Merge desired changes by hand. Run `add` to record a baseline only if the resulting files match the catalog. A customized file can stay customized and continue to require manual merges.
5. Review the Git diff, build the app and exercise the affected forms in both themes. To roll back, restore the pre-upgrade files and lockfiles together from the clean commit, remove only files introduced by the upgrade and reinstall dependencies from the restored lockfile.

The [migration test](../tests/cli.test.mjs) runs the published alpha CLI against a local registry with a simulated earlier Button revision. It checks that the new package can update Button without a registry request while preserving a customized Input, theme, utility, other registry and aliases.

## Base UI upgrade checks

At Base UI 1.10.0, Listbox wraps `ListboxPreview` and PasswordInput wraps `PasswordFieldPreview`. Select and DropdownMenu expose optional filtering. Their [stable Zuno status](../compatibility.json) covers the documented Zuno behavior. The CLI accepts compatible 1.x dependencies, so applications can have versions other than the one tested here.

Before upgrading Base UI, build the docs and run `bun run test:critical`. It opens a fresh browser context per flow in Chromium, Firefox and WebKit. Check multiple selection, password visibility, filtered selection, menu dismissal and async focus return. Also run `bun run test:browser` and the full Chromium catalog audit. Recheck portal focus guards and background markers as described in the [control review](reviews/2026-12-20-controls.md). An upstream change that breaks a documented behavior needs an adapter fix or a documented migration before release.
