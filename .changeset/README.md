# Changesets

A changeset is a small Markdown file that says which package changes, its SemVer impact and the changelog entry. The only published package is `zunoui` (`packages/cli`). Include a changeset for the CLI and for any change to the catalog it bundles. Website-only changes and tests need no package release.

## Adding one

```sh
bun run changeset
```

Select `zunoui`, choose the impact and write one sentence for the changelog, written for users of the CLI. Commit the generated file with your PR. You can also write it by hand:

```md
---
"zunoui": patch
---

When a component file already exists, the conflict error now suggests setting `aliases.ui`.
```

| Impact | Use it for |
|---|---|
| `patch` | Fixes, messages, docs shipped in the package. |
| `minor` | New features and 0.x breaking changes with explicit migration steps. |
| `major` | The planned 1.0 contract and incompatible changes after 1.0. |

## What happens next

1. On every push to `main`, the release workflow opens or updates a "chore: release zunoui" PR that applies all pending changesets: it bumps the version and writes `packages/cli/CHANGELOG.md`.
2. Merging that PR publishes the new version to npm after the website and registry deploy succeeds, then pushes its Git tag and creates a GitHub Release with that version's changelog notes. A rerun completes a missing tag or Release without republishing the same npm version.
3. Alpha currently uses npm `latest`. Beta releases go to `beta` so consumers can opt in. The first stable release goes to `latest`. GitHub marks suffixed versions as prereleases.
4. Changesets 3 moves applied notes into `.changeset/pre/`. The version script prunes that directory for compatibility with the pinned GitHub Action. Keep the history in the changelog, Git tags and GitHub Releases. Include a fresh summary of the accumulated changes in the stable changeset.

## Release checklist

Run `node --test tests/release.test.mjs` to rehearse both release paths in temporary workspaces. Check the [roadmap](../ROADMAP.md), [compatibility guide](../docs/compatibility.md), migration test, browser matrix and catalog audit before cutting the beta.

### First beta

This branch already contains the channel switch and counter reset. The following commands document how to reproduce them from alpha.7 in an isolated checkout. Changesets increments the existing numeric suffix even when the tag changes. Do not repeat the reset on later betas.

```sh
bunx changeset pre exit
bunx changeset pre enter beta
npm pkg set version=0.1.0-beta.0 --workspace zunoui
bun run changeset
```

Select a patch for `zunoui` and include the migration notes. Commit the pending changeset together with the channel and version change. The release workflow skips the web deployment and npm publication for the intermediate `beta.0`. Review the generated version PR for `0.1.0-beta.1` and an unchanged set of private manifests. Use normal patch changesets for subsequent beta fixes.

### First stable release

After the beta review, run `bunx changeset pre exit` and add a patch changeset for `zunoui`. Update the release status and switch install commands from `@beta` to `@latest` in the site, examples, READMEs, contribution guide and roadmap. Confirm the version PR removes `pre.json`, produces `0.1.0` and includes migration instructions. Merge only after CI is green.

For each release, check the deployed gallery and public registry, compare `npm view zunoui dist-tags` with the intended channel and verify the GitHub Release and tag. Install the exact published version in a clean consumer, run `--version`, `init`, `add button` and `diff button`, and confirm a clean build.
