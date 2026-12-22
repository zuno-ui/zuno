// Changesets 3 moves applied notes into pre/. The pinned changesets/action v1
// treats any directory here as a legacy changeset. Keep the release history
// in CHANGELOG.md and write a fresh summary when leaving prerelease mode.
import { readdir, rm, rmdir } from "node:fs/promises"

const dir = ".changeset/pre"
try {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".md")) await rm(`${dir}/${entry.name}`)
  }
  await rmdir(dir)
} catch (error) {
  if (error.code !== "ENOENT") throw error
}
